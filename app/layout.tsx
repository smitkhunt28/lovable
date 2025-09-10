import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
// import "./globals.css";
import { ThemeProvider } from "@/app/components/theme-provider";

// Primary font for body text
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Monospace font for code and technical elements
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Open Lovable",
  description: "Re-imagine any website in seconds with AI-powered website builder.",
  keywords: ["AI", "website builder", "React", "Next.js", "web development"],
  authors: [{ name: "Open Lovable Team" }],
  creator: "Open Lovable",
  publisher: "Open Lovable",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: "Open Lovable",
    description: "Re-imagine any website in seconds with AI-powered website builder.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Lovable",
    description: "Re-imagine any website in seconds with AI-powered website builder.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="/fonts/inter-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        
        {/* Optimize rendering */}
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
        
        {/* Performance hints */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body 
        className={`
          ${inter.className}
          font-sans
          antialiased
          bg-background
          text-foreground
          selection:bg-primary/20
          selection:text-primary-foreground
          scroll-smooth
          overflow-x-hidden
        `}
        style={{
          // CSS custom properties for enhanced theming
          '--font-sans': inter.style.fontFamily,
          '--font-mono': jetbrainsMono.style.fontFamily,
        } as React.CSSProperties}
      >
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:absolute
            focus:top-4
            focus:left-4
            focus:z-50
            focus:px-4
            focus:py-2
            focus:bg-primary
            focus:text-primary-foreground
            focus:rounded-md
            focus:font-medium
            focus:shadow-lg
            focus:outline-none
            focus:ring-2
            focus:ring-ring
            focus:ring-offset-2
            transition-all
            duration-200
          "
        >
          Skip to main content
        </a>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
          storageKey="open-lovable-theme"
        >
          <div 
            id="main-content"
            className="
              min-h-screen
              flex
              flex-col
              relative
              isolate
            "
          >
            {/* Background gradient overlay for enhanced visual depth */}
            <div 
              className="
                fixed
                inset-0
                -z-10
                bg-gradient-to-br
                from-background
                via-background/95
                to-muted/50
                pointer-events-none
              "
              aria-hidden="true"
            />
            
            {/* Subtle noise texture for premium feel */}
            <div 
              className="
                fixed
                inset-0
                -z-10
                opacity-[0.015]
                pointer-events-none
              "
              aria-hidden="true"
            />

            {/* Main content wrapper with enhanced styling */}
            <main className="flex-1 relative">
              {children}
            </main>

            {/* Global loading indicator */}
            <div 
              id="global-loading"
              className="
                fixed
                top-0
                left-0
                right-0
                h-1
                bg-gradient-to-r
                from-primary/50
                via-primary
                to-primary/50
                transform
                -translate-x-full
                transition-transform
                duration-300
                ease-out
                z-50
                opacity-0
                pointer-events-none
              "
              aria-hidden="true"
            />
          </div>
        </ThemeProvider>

        {/* Enhanced focus management */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Enhanced focus management for better accessibility
                document.addEventListener('keydown', function(e) {
                  if (e.key === 'Tab') {
                    document.body.classList.add('keyboard-navigation');
                  }
                });
                
                document.addEventListener('mousedown', function() {
                  document.body.classList.remove('keyboard-navigation');
                });

                // Smooth loading indicator
                window.addEventListener('beforeunload', function() {
                  var loader = document.getElementById('global-loading');
                  if (loader) {
                    loader.style.opacity = '1';
                    loader.style.transform = 'translateX(0)';
                  }
                });
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
