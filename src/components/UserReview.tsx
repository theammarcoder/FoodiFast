"use client";

import { useState } from "react";
import { Star, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, useCollection, useMemoFirebase, errorEmitter, FirestorePermissionError } from "@/firebase";
import { collection, addDoc, serverTimestamp, query, orderBy } from "firebase/firestore";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Skeleton } from "./ui/skeleton";
import { formatDistanceToNow } from 'date-fns';


type Review = {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
};


function ReviewItem({ review }: { review: Review }) {
  const timeAgo = review.createdAt ? formatDistanceToNow(new Date(review.createdAt.seconds * 1000), { addSuffix: true }) : 'Just now';
  
  return (
    <Card className="bg-secondary/30">
      <CardHeader className="flex-row gap-4 items-center pb-2">
         <Avatar className="h-10 w-10">
            <AvatarFallback><UserIcon /></AvatarFallback>
          </Avatar>
        <div>
          <CardTitle className="text-base">{review.userName}</CardTitle>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                )}
              />
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground italic">"{review.comment}"</p>
        <p className="text-xs text-muted-foreground text-right mt-2">{timeAgo}</p>
      </CardContent>
    </Card>
  );
}


export function UserReview() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const reviewsQuery = useMemoFirebase(() => 
    firestore ? query(collection(firestore, "reviews"), orderBy("createdAt", "desc")) : null, 
    [firestore]
  );
  const { data: reviews, isLoading: reviewsLoading } = useCollection<Review>(reviewsQuery);

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "Please login to submit a review",
        variant: "destructive",
      });
      return;
    }
    if (rating === 0) {
      toast({
        title: "Please select a rating",
        variant: "destructive",
      });
      return;
    }
    if (!comment) {
      toast({
        title: "Please enter a comment",
        variant: "destructive",
      });
      return;
    }

    if (!firestore) return;
    
    const reviewData = {
      userId: user.uid,
      userName: user.displayName || "Anonymous",
      rating,
      comment,
      createdAt: serverTimestamp(),
    };

    const reviewsCollection = collection(firestore, "reviews");
    
    addDoc(reviewsCollection, reviewData)
      .then(() => {
        toast({
          title: "Review Submitted!",
          description: "Thanks for your feedback!",
        });
        setRating(0);
        setComment("");
      })
      .catch((serverError) => {
        const permissionError = new FirestorePermissionError({
          path: reviewsCollection.path,
          operation: 'create',
          requestResourceData: reviewData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Leave a Review</CardTitle>
          <CardDescription>Let us know what you think about our service.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center space-x-1">
            {[...Array(5)].map((_, index) => {
              const starValue = index + 1;
              return (
                <button
                  key={starValue}
                  type="button"
                  onClick={() => setRating(starValue)}
                  onMouseEnter={() => setHover(starValue)}
                  onMouseLeave={() => setHover(rating)}
                  className="focus:outline-none"
                >
                  <Star
                    className={cn(
                      "h-8 w-8 cursor-pointer transition-colors",
                      starValue <= (hover || rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    )}
                  />
                </button>
              );
            })}
          </div>
          <Textarea
            placeholder="Tell us more about your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button onClick={handleSubmit} className="w-full">
            Submit Review
          </Button>
        </CardContent>
      </Card>
      <div className="mt-8 space-y-4">
        {reviewsLoading ? (
            [...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 w-full" />)
        ) : (
          reviews?.map((review) => <ReviewItem key={review.id} review={review} />)
        )}
         {reviews && reviews.length === 0 && !reviewsLoading && (
            <p className="text-center text-muted-foreground">Be the first to leave a review!</p>
        )}
      </div>
    </>
  );
}

    