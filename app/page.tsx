import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Map } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-slate-100 flex flex-col items-center justify-center p-8 text-center">
      <div className="max-w-2xl space-y-8">
        <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white mb-4 shadow-lg rotate-3 hover:rotate-6 transition-transform">
                <Map className="w-8 h-8" />
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-slate-900 font-outfit">
                PassCompare <span className="text-primary">MVP</span>
            </h1>
            <p className="text-xl text-slate-600">
                AI-powered travel pass optimization. Find the perfect combination of tickets and passes for your trip.
            </p>
        </div>

        <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="h-24 w-40 flex-col gap-2 text-lg shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 transition-all hover:-translate-y-1">
                <Link href="/search?q=Tokyo">
                    <span className="text-2xl">🗼</span>
                    Tokyo
                </Link>
            </Button>
            
            <Button asChild size="lg" variant="secondary" className="h-24 w-40 flex-col gap-2 text-lg shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-all hover:-translate-y-1 bg-white text-slate-900 hover:bg-slate-50 border-2 border-slate-100">
                <Link href="/search?q=Osaka">
                    <span className="text-2xl">🐙</span>
                    Osaka
                </Link>
            </Button>
        </div>
        
        <div className="pt-12 text-sm text-slate-400">
            System Status: <span className="text-teal-600 font-medium">● Systems Operational</span>
        </div>
      </div>
    </div>
  );
}
