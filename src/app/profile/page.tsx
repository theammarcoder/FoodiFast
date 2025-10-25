
"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Edit, LogOut } from "lucide-react";
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { useUser as useAuthUser } from "@/firebase/auth/use-user";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function ProfilePage() {
  const { toast } = useToast();
  const user = useAuthUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (user === null) {
      router.push('/login');
    }
  }, [user, router]);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || "");
      setPhoneNumber(user.phoneNumber || "");
      // If you store phone number in Firestore, you'd fetch it here.
      // For now, we'll use the auth profile's phoneNumber.
    }
  }, [user]);
  
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    const profileData = {
      name: displayName,
      phoneNumber: phoneNumber,
      email: user.email // keep email in sync
    };

    // Update Firebase Auth profile (non-blocking)
    updateProfile(user, { displayName }).catch((error) => {
      console.error("Error updating auth profile:", error);
       toast({
        title: "Auth Update Failed",
        description: error.message || "Could not update auth profile.",
        variant: "destructive",
      });
    });

    // Update Firestore document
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

  const handlePictureChange = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Here you would typically upload the file to Firebase Storage
      // and get a download URL to update the user's photoURL.
      // For now, we'll just log it and show a toast.
      console.log("Selected file:", file.name);
      toast({
        title: "Image Upload",
        description: "Image upload functionality is not implemented yet.",
      });
    }
  };

  if (user === undefined) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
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
              {user.photoURL ? <AvatarImage src={user.photoURL} alt="User avatar" /> :
                <AvatarFallback>
                  <User className="h-12 w-12" />
                </AvatarFallback>
              }
            </Avatar>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
            <Button variant="outline" onClick={handlePictureChange}>
              <Edit className="mr-2 h-4 w-4" />
              Change Picture
            </Button>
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
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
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

