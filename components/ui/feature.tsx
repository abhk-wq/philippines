"use client";

import { Check, TrendingUp, Users, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DisplayCards from "@/components/ui/display-cards";

function Feature() {
  return (
    <div className="w-full py-20 lg:py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid rounded-lg container p-8 grid-cols-1 gap-8 items-center lg:grid-cols-2">
          <div className="flex gap-10 flex-col">
            <div className="flex gap-4 flex-col">
              <div>
                <Badge variant="outline">Trade Intelligence</Badge>
              </div>
              <div className="flex gap-2 flex-col">
                <h2 className="text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular">
                  The Best Provider of Mexico Import Export Data
                </h2>
                <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left">
                  We provide 100% authentic import and export data of Mexico along with customs details. Since 2011, we have been serving quality trade data and reports at competitive prices.
                </p>
              </div>
            </div>
            <div className="grid lg:pl-6 grid-cols-1 sm:grid-cols-3 items-start lg:grid-cols-1 gap-6">
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p>Authentic Data Sources</p>
                  <p className="text-muted-foreground text-sm">
                    Data collected from Mexican Customs, Port Authorities, and verified Trade Associations.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p>Serving Since 2011</p>
                  <p className="text-muted-foreground text-sm">
                    Over a decade of experience providing quality trade data and market research insights.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p>Competitive Pricing</p>
                  <p className="text-muted-foreground text-sm">
                    Quality trade data and reports at very competitive prices for businesses of all sizes.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <DisplayCards cards={[
              {
                icon: <TrendingUp className="size-4 text-blue-300" />,
                title: "Import Data",
                description: "Access Mexico customs data",
                date: "Updated Daily",
                iconClassName: "text-blue-500",
                titleClassName: "text-blue-500",
                className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
              },
              {
                icon: <Users className="size-4 text-purple-300" />,
                title: "Export Data",
                description: "Find trusted trade partners",
                date: "Real-time",
                iconClassName: "text-purple-500",
                titleClassName: "text-purple-500",
                className: "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
              },
              {
                icon: <BarChart3 className="size-4 text-green-300" />,
                title: "Analytics",
                description: "Market insights & reports",
                date: "Since 2011",
                iconClassName: "text-green-500",
                titleClassName: "text-green-500",
                className: "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10",
              },
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
