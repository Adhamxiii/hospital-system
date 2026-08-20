import Image from "next/image";

import { Button } from "@/components/ui/button";
import { QuickBookingForm } from "@/features/appointments/components/quick-booking-form";

const Hero = () => {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/60 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Advanced <br />
            <span className="text-red-600">Medical Care</span>
          </h1>
          <p className="text-x1 text-gray-200 max-w-1g">
            Experience world-class healthcare with our expert doctors and
            state-of-the-art facilities. Your health is our priority.
          </p>
          <div className="flex gap-4">
            <Button className="bg-red-600 hover:bg-red-600/90 text-white border-0">
              Book Appointment
            </Button>
            <Button
              variant="outline"
              className="text-black border-red-600 hover:bg-red-600/20 hover:text-white backdrop-blur-sm"
            >
              Our Doctors
            </Button>
          </div>
        </div>

        <div className="bg-background/80 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/10 max-w-md w-full ml-auto">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Quick Booking
          </h2>
          <QuickBookingForm />
        </div>
      </div>
    </div>
  );
};

export default Hero;
