import {
  BadgeCheck,
  Beaker,
  Boxes,
  Factory,
  FileCheck2,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Star,
  Truck,
} from "lucide-react";

export const navigationItems = [
  { label: "Products", labelHi: "उत्पाद", href: "#products" },
  { label: "Process", labelHi: "प्रक्रिया", href: "#process" },
  { label: "Quality", labelHi: "गुणवत्ता", href: "#quality" },
  { label: "Contact", labelHi: "संपर्क", href: "#contact" },
];

export const brandMetrics = [
  ["100%", "Chemical-free focus", "रसायन-मुक्त ध्यान"],
  ["5-Step", "Farm-to-table process", "खेत से मेज़ तक प्रक्रिया"],
  ["B2B", "Bulk-ready production", "थोक आपूर्ति के लिए तैयार"],
  ["Fresh", "Batch-led sourcing", "ताज़ा बैच आधारित सोर्सिंग"],
];

export const products = [
  {
    name: "Organic Gud Blocks",
    nameHi: "ऑर्गेनिक गुड़ ब्लॉक",
    note: "Slow-set blocks with deep caramel notes for daily wellness.",
    noteHi: "रोज़ाना स्वास्थ्य के लिए गहरे कैरेमेल स्वाद वाले पारंपरिक गुड़ ब्लॉक।",
    accent: "01",
  },
  {
    name: "Jaggery Powder",
    nameHi: "गुड़ पाउडर",
    note: "Fine, easy-to-use powder for beverages, sweets, and kitchens.",
    noteHi: "पेय, मिठाइयों और रसोई के लिए बारीक और आसानी से उपयोग होने वाला पाउडर।",
    accent: "02",
  },
  {
    name: "Liquid Jaggery",
    nameHi: "तरल गुड़",
    note: "Glossy natural sweetness for food brands and premium recipes.",
    noteHi: "फूड ब्रांड्स और प्रीमियम रेसिपी के लिए प्राकृतिक तरल मिठास।",
    accent: "03",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Cane Selection",
    titleHi: "गन्ने का चयन",
    copy: "Fresh sugarcane is sourced from trusted farms with batch-level attention.",
    copyHi: "विश्वसनीय खेतों से ताज़ा गन्ना चुना जाता है और हर बैच पर ध्यान दिया जाता है।",
    image: "/assets/sugarcane-farm.png",
  },
  {
    step: "02",
    title: "Slow Boiling",
    titleHi: "धीमी आँच पर पकाना",
    copy: "Juice is reduced patiently to preserve natural sweetness and depth.",
    copyHi: "रस को धैर्य से पकाया जाता है ताकि प्राकृतिक मिठास और गहराई बनी रहे।",
    image: "/assets/jaggery-hero.png",
  },
  {
    step: "03",
    title: "Natural Setting",
    titleHi: "प्राकृतिक जमावट",
    copy: "No sulphur, no shortcuts. Just clean moulding and careful packing.",
    copyHi: "न सल्फर, न शॉर्टकट। सिर्फ स्वच्छ मोल्डिंग और सावधानीपूर्वक पैकिंग।",
    image: "/assets/jaggery-products.png",
  },
];

export const trustItems = [
  {
    icon: Beaker,
    title: "Lab Tested",
    titleHi: "लैब टेस्टेड",
    copy: "Quality checks support purity, consistency, and buyer confidence.",
    copyHi: "गुणवत्ता जांच शुद्धता, स्थिरता और खरीदार के भरोसे को मजबूत करती है।",
  },
  {
    icon: ShieldCheck,
    title: "No Chemicals",
    titleHi: "कोई रसायन नहीं",
    copy: "Made without sulphur, artificial color, or chemical shortcuts.",
    copyHi: "सल्फर, कृत्रिम रंग या रासायनिक शॉर्टकट के बिना बनाया गया।",
  },
  {
    icon: Sprout,
    title: "Farm Sourced",
    titleHi: "खेत से सोर्सिंग",
    copy: "Sugarcane is selected through trusted farming relationships.",
    copyHi: "विश्वसनीय किसानों से चुने हुए गन्ने की सोर्सिंग।",
  },
  {
    icon: PackageCheck,
    title: "Hygienic Packing",
    titleHi: "स्वच्छ पैकिंग",
    copy: "Clean handling and reliable packaging for retail and bulk supply.",
    copyHi: "रिटेल और थोक आपूर्ति के लिए साफ हैंडलिंग और भरोसेमंद पैकिंग।",
  },
];

export const storyPillars = [
  { icon: Leaf, label: "Clean sourcing", labelHi: "स्वच्छ सोर्सिंग" },
  { icon: Factory, label: "Traditional making", labelHi: "पारंपरिक निर्माण" },
  { icon: Truck, label: "Bulk supply", labelHi: "थोक आपूर्ति" },
];

export const b2bProofPoints = [
  { icon: Boxes, label: "Bulk-ready packs", labelHi: "थोक पैक तैयार" },
  { icon: FileCheck2, label: "Reports and certificates", labelHi: "रिपोर्ट और प्रमाणपत्र" },
  { icon: BadgeCheck, label: "Quality-led batches", labelHi: "गुणवत्ता आधारित बैच" },
];

export const testimonial = {
  icon: Star,
  quote:
    "A premium jaggery brand should make purity visible. This design does that through calm space, warm photography, proof-led sections, and direct buyer CTAs.",
  quoteHi:
    "एक प्रीमियम गुड़ ब्रांड को शुद्धता साफ़ दिखानी चाहिए। यह डिज़ाइन शांत स्पेस, गर्म तस्वीरों, भरोसेमंद सेक्शन और सीधे खरीदार CTA से वही करता है।",
  label: "Brand strategy direction",
  labelHi: "ब्रांड रणनीति दिशा",
};
