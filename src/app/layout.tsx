import "./globals.css";
import ThemeRegistry from "@/styles/themeRegistry";
import {Providers} from "@/providers/Providers";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Providers>
            {children}
          </Providers>
        </ThemeRegistry>
      </body>
    </html>
  );
}
