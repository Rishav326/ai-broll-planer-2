"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Copy, Check, Loader2 } from "lucide-react";

export default function ProductDescriptionGenerator() {
  const [productDetails, setProductDetails] = useState("");
  const [generatedDescription, setGeneratedDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    if (!productDetails.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation with a delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Mock generated description
    const mockDescription = `Introducing our exquisite ${productDetails.includes("cotton") ? "premium cotton" : "high-quality"} piece that combines style with comfort. 

Crafted with meticulous attention to detail, this ${productDetails.includes("dress") ? "stunning dress" : "versatile garment"} features ${productDetails.includes("floral") ? "a beautiful floral pattern" : "an elegant design"} that effortlessly transitions from day to night.

Key Features:
• ${productDetails.includes("cotton") ? "100% organic cotton fabric" : "Premium quality materials"}
• ${productDetails.includes("blue") || productDetails.includes("red") || productDetails.includes("green") ? "Vibrant, fade-resistant colors" : "Timeless neutral tones"}
• ${productDetails.includes("casual") ? "Relaxed fit for everyday comfort" : "Tailored silhouette for a polished look"}
• Easy care - machine washable

Perfect for ${productDetails.includes("formal") ? "special occasions and professional settings" : "both casual outings and dressed-up events"}. Pair with your favorite accessories to create a look that's uniquely you.

Available in multiple sizes. Order now and experience the perfect blend of fashion and function.`;

    setGeneratedDescription(mockDescription);
    setIsGenerating(false);
  };

  const handleCopy = async () => {
    if (!generatedDescription) return;
    
    await navigator.clipboard.writeText(generatedDescription);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <span className="text-lg font-semibold text-foreground">
              DescribeAI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Dashboard
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              History
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Settings
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">
            Product Description Generator
          </h1>
          <p className="text-muted-foreground text-pretty">
            Enter your product details and let AI craft compelling descriptions
            that convert
          </p>
        </div>

        {/* Generator Card */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-medium text-card-foreground">
              Generate Description
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Input Section */}
            <div className="space-y-2">
              <Label
                htmlFor="product-details"
                className="text-sm font-medium text-foreground"
              >
                Enter product details (e.g., fabric, color, style)
              </Label>
              <Textarea
                id="product-details"
                placeholder="Example: Blue cotton summer dress with floral print, V-neck, knee-length, casual style..."
                value={productDetails}
                onChange={(e) => setProductDetails(e.target.value)}
                className="min-h-[120px] bg-input border-border text-foreground placeholder:text-muted-foreground resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !productDetails.trim()}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 font-medium"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Description
                </>
              )}
            </Button>

            {/* Output Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-foreground">
                  AI Generated Result
                </Label>
                {generatedDescription && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="h-8 px-3 text-muted-foreground hover:text-foreground"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                )}
              </div>
              <div
                className={`min-h-[280px] rounded-lg border border-border bg-secondary/50 p-4 ${
                  generatedDescription
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {generatedDescription ? (
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {generatedDescription}
                  </pre>
                ) : (
                  <div className="h-full min-h-[250px] flex items-center justify-center text-sm">
                    <p className="text-center">
                      Your AI-generated product description will appear here...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-6 p-4 rounded-lg border border-border bg-card/50">
          <h3 className="text-sm font-medium text-foreground mb-2">
            Tips for better results:
          </h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Include specific materials (cotton, silk, polyester)</li>
            <li>• Mention colors and patterns</li>
            <li>• Describe the style (casual, formal, vintage)</li>
            <li>• Add target audience or occasion details</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
