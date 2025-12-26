

import logo from "./logo.png";
import video_bg from "./home-page-banner.mp4";
import people from "./people.png";
import people_org from "./people-org.png";
import dollar from "./dollar.png";


export const steps = [
  {
    step: "Step 1",
    title: "Select an image",
    description:
      "First, choose the image you want to remove background from by clicking on 'Start from a photo'. Your image format can be PNG or JPG. We support all image dimensions."
  },
  {
    step: "Step 2",
    title: "Let magic remove the background",
    description:
      "Our tool automatically removes the background from your image. Choose white, transparent or any custom background color."
  },
  {
    step: "Step 3",
    title: "Download your image",
    description:
      "After selecting a new background color, download your photo and you're done."
  }
];

export const assets = {
  logo,
  video_bg,
  people,
  people_org,
  dollar,
};

export const categories=["people","product","animal","car","others"];

// assets.js

export const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "₹0",
    duration: "Free forever",
    description: "Perfect for trying background removal",
    features: [
      "5 images per day",
      "Standard quality",
      "Watermarked downloads",
      "Single background removal",
      "Community support"
    ],
    buttonText: "Get Started",
    popular: false
  },

  {
    id: "premium",
    name: "Premium",
    price: "₹299",
    duration: "per month",
    description: "Best for creators & freelancers",
    features: [
      "500 images per month",
      "HD quality output",
      "No watermark",
      "Bulk background removal",
      "Faster processing",
      "Email support"
    ],
    buttonText: "Upgrade Now",
    popular: true
  },

  {
    id: "ultimate",
    name: "Ultimate",
    price: "₹999",
    duration: "per month",
    description: "For agencies & professionals",
    features: [
      "Unlimited images",
      "Ultra HD quality",
      "No watermark",
      "Batch processing",
      "API access",
      "Priority support",
      "Commercial usage"
    ],
    buttonText: "Go Ultimate",
    popular: false
  }
];

export const testimonials = [
  {
    id: 1,
    quote:
      "We are impressed by the AI and think it's the best choice on the market.",
    author: "Anthony Walker",
    handle: "@_webarchitect_",
  },
  {
    id: 2,
    quote:
      "remove.bg is leaps and bounds ahead of the competition. A thousand times better. It simplified the whole process.",
    author: "Sarah Johnson",
    handle: "@techlead_sarah",
  },
  {
    id: 3,
    quote:
      "We were impressed by its ability to account for pesky, feathery hair without making an image look jagged and unnatural.",
    author: "Michael Chen",
    handle: "@coding_newbie",
  },
];

// export const FOOTER_CONSTANTS = [
//   {
//     url: "https://facebook.com/yourprofile",
//     logo: "https://img.icons8.com/fluency/48/facebook-new.png",
//     name: "Facebook",
//   },
// //   {
// //     url: "https://linkedin.com/in/yourprofile",
// //     logo: "https://img.icons8.com/fluency/48/linkedin.png",
// //     name: "LinkedIn",
// //   },
//       {
//     name: "LinkedIn",
//     url: "https://www.linkedin.com/in/surya-shekhar-sasmal-a5411b326",
//     logo: "https://img.icons8.com/fluent/48/000000/linkedin.png",
//   },
// //   {
// //     url: "https://instagram.com/yourprofile",
// //     logo: "https://img.icons8.com/fluency/48/instagram-new.png",
// //     name: "Instagram",
// //   },
//     {
//     name: "Instagram",
//     url: "https://www.instagram.com/suryashekharsasmal",
//     logo: "https://img.icons8.com/fluent/48/000000/instagram-new.png",
//   },
//   {
//     url: "https://twitter.com/yourprofile",
//     logo: "https://img.icons8.com/fluency/48/twitter.png",
//     name: "Twitter",
//   },
//      {
//         name: "GeeksforGeeks",
//         url: "https://auth.geeksforgeeks.org/user/suryashekhwxwk/",
//         logo: "https://img.icons8.com/ios-filled/30/000000/geeksforgeeks.png"
//     }
// ];


// export const FOOTER_CONSTANTS = [
//   {
//     url: "https://facebook.com/yourprofile",
//     logo: "https://img.icons8.com/fluency/48/facebook-new.png",
//     name: "Facebook",
//   },
//   {
//     name: "LinkedIn",
//     url: "https://www.linkedin.com/in/surya-shekhar-sasmal-a5411b326",
//     logo: "https://img.icons8.com/fluent/48/000000/linkedin.png",
//   },
//   {
//     name: "Instagram",
//     url: "https://www.instagram.com/suryashekharsasmal",
//     logo: "https://img.icons8.com/fluent/48/000000/instagram-new.png",
//   },
//   {
//     url: "https://twitter.com/yourprofile",
//     logo: "https://img.icons8.com/fluency/48/twitter.png",
//     name: "Twitter",
//   },
//   {
//     name: "GeeksforGeeks",
//     url: "https://auth.geeksforgeeks.org/user/suryashekhwxwk/",
//     // Changed logo to a more vibrant and appropriately sized icon for better visibility
//     logo: "https://img.icons8.com/color/48/000000/geeksforgeeks.png",
//   },
// ];


// This should be in your assets file: ../assets/assets.js

export const FOOTER_CONSTANTS = [
  {
    url: "https://facebook.com/yourprofile",
    logo: "https://img.icons8.com/fluency/48/facebook-new.png",
    name: "Facebook",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/surya-shekhar-sasmal-a5411b326",
    logo: "https://img.icons8.com/fluent/48/000000/linkedin.png",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/suryashekharsasmal",
    logo: "https://img.icons8.com/fluent/48/000000/instagram-new.png",
  },
  {
    url: "https://twitter.com/yourprofile",
    logo: "https://img.icons8.com/fluency/48/twitter.png",
    name: "Twitter",
  },
  {
    name: "GeeksforGeeks",
    url: "https://auth.geeksforgeeks.org/user/suryashekhwxwk/",
    // I chose a clearer color logo for GfG
    // logo: "https://img.icons8.com/color/48/000000/geeksforgeeks.png",
    logo: "https://img.icons8.com/color/48/000000/geeksforgeeks.png",
  },
];