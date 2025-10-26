
"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, LogOut, Loader2 } from "lucide-react";
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { useUser as useAuthUser } from "@/firebase/auth/use-user";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function ProfilePage() {
  const { toast } = useToast();
  const user = useAuthUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");


  useEffect(() => {
    if (user === null) {
      router.push('/login');
    }
  }, [user, router]);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || "");
    }
  }, [user]);
  
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    const profileData = {
      name: displayName,
      email: user.email 
    };

    updateProfile(user, { displayName }).catch((error) => {
      console.error("Error updating auth profile:", error);
       toast({
        title: "Auth Update Failed",
        description: error.message || "Could not update auth profile.",
        variant: "destructive",
      });
    });

    const userDocRef = doc(firestore, "users", user.uid);
    setDoc(userDocRef, profileData, { merge: true })
      .then(() => {
        toast({
          title: "Profile Updated",
          description: "Your information has been successfully updated.",
        });
      })
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'update',
          requestResourceData: profileData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      router.push("/");
    }
  };

  if (user === undefined) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center space-x-2">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (user === null) {
    return null; // Redirecting
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle className="text-3xl">User Profile</CardTitle>
            <CardDescription>View and manage your personal information.</CardDescription>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-24 w-24">
              <AvatarFallback>
                <User className="h-12 w-12" />
              </AvatarFallback>
            </Avatar>
            <div>
                <h2 className="text-2xl font-semibold">{displayName || 'User'}</h2>
                <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user.email || ""} readOnly/>
            </div>
            <Button type="submit" className="w-full">
              Update Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
