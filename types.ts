export interface FeatureProps {
  badge: string;
  title: string;
  description: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface PricingCardProps {
  title: string;
  price: string;
  oldPrice: string;
  description: string;
  features: string[];
  isPrimary?: boolean;
  buttonText: string;
  link: string;
}