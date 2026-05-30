import storefrontImage from '../../assets/gen/storefront.png';
import menuStoryImage from '../../assets/gen/menu-story.png';
import menuMainImage from '../../assets/gen/menu-main.png';
import popularGridImage from '../../assets/gen/popular-grid.png';
import specialsGridImage from '../../assets/gen/specials-grid.png';
import smallPlatesGridImage from '../../assets/gen/small-plates-grid.png';

export const siteAssets = {
  storefrontImage,
  menuStoryImage,
  menuMainImage,
  popularGridImage,
  specialsGridImage,
  smallPlatesGridImage,
};

export const siteDetails = {
  name: 'Gen Japanese Restaurant',
  shortName: 'Gen',
  mark: '\u6e90',
  tagline: 'Comfort Japanese in Brooklyn',
  addressLine1: '659 Washington Ave.',
  addressLine2: 'Brooklyn, NY 11238',
  phone: '(718) 398-3550',
  email: 'info@genbrooklyn.com',
  deliveryHours: 'Tue-Sun 5:30pm-9:30pm',
  dineInHours: 'Tue-Fri 5:30pm-10:00pm',
  weekendHours: 'Sat 1:00pm-10:00pm, Sun 1:00pm-9:30pm',
  story:
    'Gen has been serving Brooklyn for around two decades with a cozy, natural approach to Japanese dining rooted in comfort, balance, and thoughtful ingredients.',
};

export const experienceGallery = [
  {
    title: 'Washington Avenue Storefront',
    caption: 'A neighborhood spot with a familiar front door and warm wood details.',
    image: storefrontImage,
    imagePosition: 'center center',
  },
  {
    title: 'Popular Plates',
    caption: 'Agedashi tofu, pork belly, edamame, and hot pot in a casual shared-table setting.',
    image: popularGridImage,
    imagePosition: 'center top',
  },
  {
    title: 'Chef Highlights',
    caption: 'Rolls, sashimi, karaage, and desserts presented with the richness of an in-service meal.',
    image: specialsGridImage,
    imagePosition: 'center 18%',
  },
  {
    title: 'Small Plates',
    caption: 'Seasonal vegetables, hijiki, and matcha dessert that shape the quieter side of the menu.',
    image: smallPlatesGridImage,
    imagePosition: 'center top',
  },
];

export const serviceMoments = [
  {
    title: 'Pickup & Dine In',
    description:
      'Designed for a smooth neighborhood rhythm, from dinner reservations to quick takeout after work.',
  },
  {
    title: 'Delivery Window',
    description:
      'Evening delivery service focused on signature comfort dishes, rolls, and small plates.',
  },
  {
    title: 'Real Menu, Real Place',
    description:
      "The experience is built directly from Gen's storefront, menu boards, and actual dish photography.",
  },
];

export const menuBoardImages = [
  {
    title: 'Menu Story',
    subtitle: 'Restaurant story, kitchen selections, and service details.',
    image: menuStoryImage,
  },
  {
    title: 'Core Menu',
    subtitle: 'Appetizers, sushi, rolls, specialty rolls, and dietary guidance.',
    image: menuMainImage,
  },
];
