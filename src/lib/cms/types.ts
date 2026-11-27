export interface WPPage {
  id: number;
  parent: number;
  menu_order: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  modified_gmt?: string;
  meta?: {
    [key: string]: string[] | undefined;
  };
}

export interface WPMedia {
  id: number;
  slug: string;
  alt_text?: string;
  guid: { rendered: string };
  caption: { rendered: string };
}

export interface WPPost {
  id: number;
  menu_order: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  categories: number[];
  featured_image_url: string;
  date_gmt: string;
  modified_gmt?: string;
  tag_names: string;
  meta: {
    [key: string]: string[];
  };
}

export interface WPPartner {
  id: number;
  name: string;
  url: string;
  image: string;
  order: number;
}

export interface WPGalleryImageDetail {
  id: string;
  attachment_id: number;
  title: string;
  description: string;
  src: string;
  order: number;
}

export interface WPGallery {
  id: string;
  name: string;
  main_image: string;
  main_image_id: number;
  order: number;
  images?: WPGalleryImageDetail[];
}

export interface PriceItem {
  service: string;
  price: string;
  note?: string;
}

export interface PriceList {
  id: string | number;
  title: string;
  valid_from: string;
  icon?: string;
  items: PriceItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  captcha: string;
}

/** A szolgáltatás-kártyákhoz és részletező oldalhoz használt nézetmodell */
export interface Service {
  id: number;
  title: string;
  description: string;
  image_url: string;
  category: string | null;
  display_order: number;
  detailed_content: string | null;
  slug: string | null;
  meta: { [key: string]: string[] };
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  location: string;
  type: string;
  department: string;
  summary: string;
  description: string;
  postedDate: string;
}
