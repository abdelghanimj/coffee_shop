
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      home: "Home",
      about: "About",
      menu: "Menu",
      contact: "Contact",
      welcome: "Welcome to Brew Haven",
      coffeeMade: "Coffee Made",
      withLove: "With Love.",
      heroDescription:
        "Discover the perfect blend of rich flavors and warm moments. Your favorite coffee is waiting for you.",
      exploreMenu: "Explore Menu",
      learnMore: "Learn More",

      aboutTitle: "About Us",
      aboutHeading: "More Than Just Coffee",
      aboutDescription:
        "At Brew Haven, we believe every cup tells a story. We serve freshly brewed coffee made with passion and the finest ingredients.",

      ourMenu: "Our Menu",
      discoverCoffee: "Discover Our Coffee",
      freshlyBrewed: "Freshly brewed, perfectly served.",
      addToCart: "Add to Cart",

      cart: "Your Cart",
      products: "Products",
      total: "Total",
      emptyCart: "Your cart is empty.",
      each: "each",
      remove: "Remove",

      espresso: "Espresso",
      espressoDescription: "Strong and rich coffee flavor.",
      cappuccino: "Cappuccino",
      cappuccinoDescription: "Espresso with creamy milk foam.",
      latte: "Latte",
      latteDescription: "Smooth coffee with steamed milk.",
      mocha: "Mocha",
      mochaDescription: "Coffee mixed with rich chocolate.",
      americano: "Americano",
      americanoDescription: "Strong black coffee with hot water.",

      checkout: "Checkout",
      fullName: "Full Name",
      enterName: "Enter your name",
      phoneNumber: "Phone Number",
      enterPhone: "Enter your phone",
      deliveryAddress: "Delivery Address",
      enterAddress: "Enter your address",
      placeOrder: "Place Order",
      emptyCartAlert: "Your cart is empty!",

      orderConfirmed: "Order Confirmed!",
      thankYou: "Thank you for choosing Brew Haven.",
      orderNumber: "Order Number",
      orderSummary: "Order Summary",
      customerInformation: "Customer Information",
      name: "Name",
      phone: "Phone",
      address: "Address",
      backToMenu: "Back to Menu",
      orderNow: "Order Now",
    },
  },

  fr: {
    translation: {
      home: "Accueil",
      about: "À propos",
      menu: "Menu",
      contact: "Contact",
      welcome: "Bienvenue chez Brew Haven",
      coffeeMade: "Un café préparé",
      withLove: "Avec Amour.",
      heroDescription:
        "Découvrez un mélange parfait de saveurs riches et de moments chaleureux. Votre café préféré vous attend.",
      exploreMenu: "Voir le menu",
      learnMore: "En savoir plus",

      aboutTitle: "À propos de nous",
      aboutHeading: "Bien plus que du café",
      aboutDescription:
        "Chez Brew Haven, chaque tasse raconte une histoire. Nous servons du café fraîchement préparé avec passion et des ingrédients de qualité.",

      ourMenu: "Notre menu",
      discoverCoffee: "Découvrez notre café",
      freshlyBrewed: "Fraîchement préparé, parfaitement servi.",
      addToCart: "Ajouter au panier",

      cart: "Votre panier",
      products: "Produits",
      total: "Total",
      emptyCart: "Votre panier est vide.",
      each: "l'unité",
      remove: "Supprimer",

      espresso: "Espresso",
      espressoDescription: "Un café fort et riche en saveurs.",
      cappuccino: "Cappuccino",
      cappuccinoDescription: "Espresso avec une mousse de lait crémeuse.",
      latte: "Latte",
      latteDescription: "Un café doux avec du lait chaud.",
      mocha: "Moka",
      mochaDescription: "Café mélangé avec du chocolat riche.",
      americano: "Américain",
      americanoDescription: "Café noir fort avec de l'eau chaude.",

      checkout: "Commander",
      fullName: "Nom complet",
      enterName: "Entrez votre nom",
      phoneNumber: "Numéro de téléphone",
      enterPhone: "Entrez votre numéro",
      deliveryAddress: "Adresse de livraison",
      enterAddress: "Entrez votre adresse",
      placeOrder: "Passer la commande",
      emptyCartAlert: "Votre panier est vide !",

      orderConfirmed: "Commande confirmée !",
      thankYou: "Merci d'avoir choisi Brew Haven.",
      orderNumber: "Numéro de commande",
      orderSummary: "Résumé de la commande",
      customerInformation: "Informations du client",
      name: "Nom",
      phone: "Téléphone",
      address: "Adresse",
      backToMenu: "Retour au menu",
      orderNow: "Commander",
    },
  },

  ar: {
    translation: {
      home: "الرئيسية",
      about: "من نحن",
      menu: "القائمة",
      contact: "اتصل بنا",
      welcome: "مرحبا بكم في Brew Haven",
      coffeeMade: "قهوة محضرة",
      withLove: "بكل حب.",
      heroDescription:
        "اكتشف مزيجاً مثالياً من النكهات الغنية واللحظات الدافئة. قهوتك المفضلة في انتظارك.",
      exploreMenu: "اكتشف القائمة",
      learnMore: "اعرف المزيد",

      aboutTitle: "من نحن",
      aboutHeading: "أكثر من مجرد قهوة",
      aboutDescription:
        "في Brew Haven نؤمن أن كل فنجان يحكي قصة. نقدم قهوة طازجة محضرة بشغف وبأفضل المكونات.",

      ourMenu: "قائمتنا",
      discoverCoffee: "اكتشف قهوتنا",
      freshlyBrewed: "قهوة طازجة، تقدم بأفضل طريقة.",
      addToCart: "أضف إلى السلة",

      cart: "سلة المشتريات",
      products: "المنتجات",
      total: "المجموع",
      emptyCart: "سلة المشتريات فارغة.",
      each: "للوحدة",
      remove: "حذف",

      espresso: "إسبريسو",
      espressoDescription: "قهوة قوية وغنية بالنكهة.",
      cappuccino: "كابتشينو",
      cappuccinoDescription: "إسبريسو مع رغوة الحليب الكريمية.",
      latte: "لاتيه",
      latteDescription: "قهوة ناعمة مع الحليب الساخن.",
      mocha: "موكا",
      mochaDescription: "قهوة ممزوجة بالشوكولاتة الغنية.",
      americano: "أمريكانو",
      americanoDescription: "قهوة سوداء قوية مع الماء الساخن.",

      checkout: "إتمام الطلب",
      fullName: "الاسم الكامل",
      enterName: "أدخل اسمك",
      phoneNumber: "رقم الهاتف",
      enterPhone: "أدخل رقم هاتفك",
      deliveryAddress: "عنوان التوصيل",
      enterAddress: "أدخل عنوانك",
      placeOrder: "تأكيد الطلب",
      emptyCartAlert: "سلة المشتريات فارغة!",

      orderConfirmed: "تم تأكيد الطلب!",
      thankYou: "شكراً لاختياركم Brew Haven.",
      orderNumber: "رقم الطلب",
      orderSummary: "ملخص الطلب",
      customerInformation: "معلومات الزبون",
      name: "الاسم",
      phone: "الهاتف",
      address: "العنوان",
      backToMenu: "العودة إلى القائمة",
      orderNow: "اطلب الآن",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
