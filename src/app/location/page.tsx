"use client";

import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";
import React from "react";

export default function LocationPage() {
  const position = { lat: 34.052235, lng: -118.243683 };
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Our Location</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Find our main hub and partner restaurants in your area.
        </p>
      </div>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <Card className="h-[60vh] w-full">
              <CardContent className="p-0 h-full w-full rounded-lg overflow-hidden">
                {apiKey ? (
                  <APIProvider apiKey={apiKey}>
                    <Map
                      defaultCenter={position}
                      defaultZoom={13}
                      gestureHandling={"greedy"}
                      disableDefaultUI={true}
                      mapId="foodiefast-map"
                    >
                      <Marker position={position} />
                    </Map>
                  </APIProvider>
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-muted">
                    <p className="text-muted-foreground text-center p-4">
                      Google Maps could not be loaded. <br/> Please ensure the API key is configured.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>FoodieFast HQ</CardTitle>
              <CardDescription>Our central operations hub.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1" />
                <div className="text-muted-foreground">
                  <p className="font-semibold text-foreground">Address</p>
                  <p>123 Foodie Lane, Flavor Town, Los Angeles, CA 12345</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1" />
                <div className="text-muted-foreground">
                  <p className="font-semibold text-foreground">Working Hours</p>
                  <p>Mon - Sun: 10:00 AM - 11:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
