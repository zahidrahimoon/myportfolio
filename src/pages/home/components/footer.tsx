import { Icon } from '@/components/ui/icons';

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-h4 text-background mb-4">React Boilerplate</h3>
            <p className="text-body text-background/70 mb-4">
              Build amazing websites faster than ever with our modern React boilerplate.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Icon name="facebook" className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Icon name="twitter" className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Icon name="instagram" className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Icon name="linkedin" className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Icon name="github" className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-subtitle text-background mb-4">Product</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#features" className="hover:text-background transition-colors text-body">Features</a></li>
              <li><a href="#pricing" className="hover:text-background transition-colors text-body">Pricing</a></li>
              <li><a href="/docs" className="hover:text-background transition-colors text-body">Documentation</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">Templates</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-subtitle text-background mb-4">Company</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-background transition-colors text-body">About</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">Blog</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">Careers</a></li>
              <li><a href="#contact" className="hover:text-background transition-colors text-body">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-subtitle text-background mb-4">Support</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-background transition-colors text-body">Help Center</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">Community</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">Status</a></li>
              <li><a href="#" className="hover:text-background transition-colors text-body">API</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-12 pt-8 text-center text-background/60">
          <p className="text-caption">&copy; 2024 React Boilerplate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 