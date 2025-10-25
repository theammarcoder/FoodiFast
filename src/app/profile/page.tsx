
"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Edit, LogOut, Loader2 } from "lucide-react";
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from "@/firebase";
import { useUser as useAuthUser } from "@/firebase/auth/use-user";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { signOut, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";
import { cropToFace } from "@/ai/flows/crop-to-face-flow";

export default function ProfilePage() {
  const { toast } = useToast();
  const user = useAuthUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isUploading, setIsUploading] = useState(false);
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
    }
  }, [user]);
  
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    const profileData = {
      name: displayName,
      phoneNumber: phoneNumber,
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

  const handlePictureChange = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user || !firestore) return;

    setIsUploading(true);

    try {
      // 1. Read file as Data URI
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async (event) => {
        const imageDataUri = event.target?.result as string;

        try {
          // 2. Crop image using Genkit flow
          const { croppedImageUri } = await cropToFace({ imageDataUri });

          // 3. Upload to Firebase Storage
          const storage = getStorage();
          const storageRef = ref(storage, `profilePictures/${user.uid}`);
          
          await uploadString(storageRef, croppedImageUri, 'data_url');
          
          // 4. Get download URL
          const downloadURL = await getDownloadURL(storageRef);

          // 5. Update user profile (Auth and Firestore)
          await updateProfile(user, { photoURL: downloadURL });
          
          const userDocRef = doc(firestore, "users", user.uid);
          await setDoc(userDocRef, { profilePictureUrl: downloadURL }, { merge: true });

          toast({
            title: "Profile Picture Updated",
            description: "Your new picture has been saved.",
          });
        } catch (error: any) {
          console.error("Error during image processing/upload:", error);
          // Check for a specific rate limit error message
          if (error.message && error.message.includes('429')) {
             toast({
              title: "Image Processing Failed",
              description: "The service is currently experiencing high demand. Please try again later.",
              variant: "destructive",
            });
          } else {
            toast({
              title: "Image Upload Failed",
              description: error.message || "Could not process or save your new picture.",
              variant: "destructive",
            });
          }
        } finally {
          setIsUploading(false);
        }
      };
      reader.onerror = (error) => {
        console.error("Error reading file:", error);
        toast({
          title: "File Error",
          description: "Could not read the selected file.",
          variant: "destructive",
        });
        setIsUploading(false);
      };
    } catch (error: any) {
      console.error("Initial file handling error:", error);
      toast({
        title: "File Error",
        description: "An unexpected error occurred while handling the file.",
        variant: "destructive",
      });
      setIsUploading(false);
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
            <div className="relative">
              <Avatar className="h-24 w-24">
                {user.photoURL ? <AvatarImage src={user.photoURL} alt="User avatar" /> :
                  <AvatarFallback>
                    <User className="h-12 w-12" />
                  </AvatarFallback>
                }
              </Avatar>
              {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                      <Loader2 className="h-8 w-8 animate-spin text-white" />
                  </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
              disabled={isUploading}
            />
            <Button variant="outline" onClick={handlePictureChange} disabled={isUploading}>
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
