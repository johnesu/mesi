import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary py-stack-xl">
      <div className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="font-headline-md text-headline-md font-bold tracking-tighter mb-4">
              MESI
            </div>
            <p className="text-on-primary/70 text-body-md max-w-xs">
              Mother Elizabeth Sewing Institute — empowering lives through the
              art of fashion.
            </p>
          </div>
          <div>
            <h4 className="font-label-lg text-label-lg uppercase tracking-wider mb-4 text-secondary-fixed">
              Quick Links
            </h4>
            <div className="space-y-3">
              <Link
                href="/training"
                className="block text-on-primary/70 hover:text-secondary-fixed transition-colors text-body-md"
              >
                Training Programs
              </Link>
              <Link
                href="/shop"
                className="block text-on-primary/70 hover:text-secondary-fixed transition-colors text-body-md"
              >
                Couture Shop
              </Link>
              <Link
                href="/bespoke"
                className="block text-on-primary/70 hover:text-secondary-fixed transition-colors text-body-md"
              >
                Bespoke Design
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-label-lg text-label-lg uppercase tracking-wider mb-4 text-secondary-fixed">
              Contact
            </h4>
            <div className="space-y-3 text-on-primary/70 text-body-md">
              <p>123 Fashion Avenue</p>
              <p>Lagos, Nigeria</p>
              <p>info@mesi.com</p>
              <p>+234 800 MESI</p>
            </div>
          </div>
          <div>
            <h4 className="font-label-lg text-label-lg uppercase tracking-wider mb-4 text-secondary-fixed">
              Follow Us
            </h4>
            <div className="space-y-3 text-on-primary/70 text-body-md">
              <p>Instagram</p>
              <p>Facebook</p>
              <p>Twitter</p>
              <p>YouTube</p>
            </div>
          </div>
        </div>
        <div className="border-t border-on-primary/20 pt-8 text-center text-on-primary/60 text-label-sm">
          <p>&copy; 2026 MESI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
