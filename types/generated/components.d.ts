import type { Schema, Struct } from '@strapi/strapi';

export interface SharedMapSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_map_sections';
  info: {
    displayName: 'Map Section';
  };
  attributes: {
    description: Schema.Attribute.String;
    embedUrl: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedPlans extends Struct.ComponentSchema {
  collectionName: 'components_shared_plans';
  info: {
    displayName: 'Plans';
  };
  attributes: {
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Feature Item';
    icon: 'indent';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String;
  };
}

export interface SharedSocialMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_medias';
  info: {
    displayName: 'Social Media';
    icon: 'address-book';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<['Instagram', 'Facebook', 'Tiktok']>;
    url: Schema.Attribute.String;
    username: Schema.Attribute.String;
  };
}

export interface SharedTechnologyItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_technology_items';
  info: {
    displayName: 'Technology Item';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    features: Schema.Attribute.Component<'shared.quote', true>;
    tittle: Schema.Attribute.String;
  };
}

export interface SharedWhatsappCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_whatsapp_ctas';
  info: {
    displayName: 'Whatsapp CTA';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    defaultMessage: Schema.Attribute.String;
    info: Schema.Attribute.Blocks;
    phoneNumber: Schema.Attribute.String;
  };
}

export interface SharedWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_shared_why_choose_uses';
  info: {
    displayName: 'Why Choose Us';
  };
  attributes: {
    features: Schema.Attribute.Component<'shared.quote', true>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.map-section': SharedMapSection;
      'shared.plans': SharedPlans;
      'shared.quote': SharedQuote;
      'shared.social-media': SharedSocialMedia;
      'shared.technology-item': SharedTechnologyItem;
      'shared.whatsapp-cta': SharedWhatsappCta;
      'shared.why-choose-us': SharedWhyChooseUs;
    }
  }
}
