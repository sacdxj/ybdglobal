export interface Product {
  model: string;
  slug: string;
  family: 'USB Cable' | 'HDMI Cable' | 'DisplayPort' | 'Hub & Dock' | 'Charger';
  interface: string;
  power: string;
  dataRate: string;
  video: string;
  material: string;
  lengths: string;
  bestFor: string;
  customization: string[];
  proofStatus: string;
  detailReady?: boolean;
  // Listed base configuration only. Alternatives and unconfirmed options stay out of numeric filters.
  usbSelection?: {
    pair: 'ac' | 'cc' | 'adapter' | 'varies';
    watts?: number;
    pd?: boolean;
    gbps?: number;
    shape?: 'elbow' | 'cutoff' | 'stand';
  };
  cardLabel?: string;
  cardFacts?: Array<{label:string;value:string}>;
  images?: Array<{src:string;alt:string;label:string}>;
  media?: {videoSrc:string;poster?:string;title:string;note:string};
  variantGroups?: Array<{model:string;format:string;connector:string;length:string;capability:string}>;
  featureHighlights?: Array<{title:string;value:string;note:string;image:string;alt:string}>;
  sourceUrl?: string;
  sourceLabel?: string;
  sourceSnapshot?: string;
  supplierClaims?: Array<[string,string]>;
  packagingClaims?: Array<[string,string]>;
}

export const products: Product[] = [
  { model:'Mini HDMI Male to HDMI Female 8K Adapter/Extension Cable – For Cameras, Portable Monitors, TVs, and Displays', slug:'/products/hdmi-cables/mini-hdmi-male-to-hdmi-female-8k-adapter/', family:'HDMI Cable', interface:'Mini HDMI male to standard HDMI female', power:'Not applicable', dataRate:'Audio and video transmission listed; bandwidth not independently verified', video:'Supplied images list 8K/60Hz, 4K/240Hz and 2K/240Hz; verify with the selected source, display and mode', material:'Gray aluminum-alloy-style housings, gold-tone connectors and braided jacket shown in supplied images; construction requires selected-sample confirmation', lengths:'0.2 m', bestFor:'Camera or portable-monitor Mini HDMI outputs connecting to a standard HDMI cable and TV or display, subject to device port and signal-mode confirmation', customization:['Product name: 8K Gray, 0.2 m','MOQ 50 pieces','US$1.68 / piece'], proofStatus:'User-provided title, six images, MOQ and price captured; 8K modes, HDMI 2.1 and material claims require selected-sample evidence', detailReady:true, cardLabel:'Mini HDMI to HDMI female adapter', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'Length',value:'0.2 m'},{label:'Price',value:'US$1.68/pc'}],
    images:[
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/02-product-angle.webp',alt:'Gray Mini HDMI male to HDMI female braided adapter cable on white background',label:'Product view'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/01-feature.webp',alt:'Mini HDMI male to HDMI female 0.2 m adapter cable with 8K and gold-plated connector claims',label:'Product features'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/03-port-compatibility.webp',alt:'Diagram comparing Mini HDMI Type C and standard HDMI Type A ports with incompatible smaller ports',label:'Port compatibility'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/04-product-angle.webp',alt:'Mini HDMI male plug and standard HDMI female socket on short braided gray cable',label:'Connector view'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/05-specifications.webp',alt:'Supplier specification and dimension diagram for Mini HDMI to HDMI female 0.2 m adapter',label:'Supplied specifications'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-female-8k-adapter/06-8k-visuals.webp',alt:'Promotional Mini HDMI to HDMI female adapter image with 8K visual claim and braided cable',label:'8K visual cue'}
    ],
    supplierClaims:[
      ['Product name','8K Gray, 0.2 m'],
      ['Connector format','Mini HDMI male to standard HDMI female'],
      ['Length','0.2 m'],
      ['Listed display modes','8K/60Hz, 4K/240Hz and 2K/240Hz in supplied image; verify on selected devices'],
      ['Material cues','Gold-tone connectors, gray aluminum-alloy-style housing and braided jacket shown in supplied images']
    ],
    packagingClaims:[
      ['MOQ','50 pieces'],
      ['Unit price','US$1.68 / piece'],
      ['Commercial note','Confirm price and display mode on selected sample before order']
    ] },
  { model:'USB 3.2 Type-A Male to Type-C Female Adapter Cable – 10Gbps Data Extension Cable for Computers (Reversible Connector, High Quality)', slug:'/products/hubs-docking/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/', family:'Hub & Dock', interface:'USB 3.2 Type-A male to USB-C female', power:'Supplier image lists up to 3A; verify selected sample and connected equipment', dataRate:'Seller lists 10 Gbps two-way transfer; confirm selected sample and device port capability', video:'Not positioned for display output', material:'Black and white braided jacket with black connector housings as shown in seller images', lengths:'0.15 m / 1.5 m / 2 m', bestFor:'Connecting USB-C accessories to a computer USB-A port for data or charging; verify accessory and host compatibility on a sample', customization:['MOQ 50 pieces for standard orders','Sample orders supported; sample terms by quotation','0.15 m: US$2.63/piece','1.5 m: US$3.57/piece','2 m: US$4.52/piece'], proofStatus:'Seller-supplied title, five images, MOQ, sample availability and length prices; performance and compatibility require selected-sample verification', detailReady:true, cardLabel:'USB-A to USB-C 10 Gbps cable', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'Samples',value:'Available'},{label:'0.15 m',value:'US$2.63/pc'},{label:'1.5 m',value:'US$3.57/pc'},{label:'2 m',value:'US$4.52/pc'}],
    images:[
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/00-main-white.webp',alt:'USB-A male to USB-C female braided adapter cable on white background',label:'White background product view'},
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/01-features.webp',alt:'USB-A male to USB-C female braided adapter cable with supplier 10 Gbps and feature claims',label:'Feature image'},
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/02-product.webp',alt:'USB-A male to USB-C female braided adapter cable on a white background',label:'Product view'},
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/03-use-cases.webp',alt:'USB-A male to USB-C female cable shown with laptop, desktop, charger, phone, drive and earphones',label:'Use cases'},
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/04-specifications.webp',alt:'USB-A to USB-C cable supplier image with 10 Gbps and 3A claims',label:'Supplier specifications'},
      {src:'/images/products/usb-3-2-type-a-male-to-type-c-female-10gbps-extension-cable/05-data.webp',alt:'USB-A to USB-C cable shown connecting a laptop and external drive',label:'Data transfer'}
    ],
    supplierClaims:[
      ['Connector format','USB 3.2 Type-A male to USB-C female'],
      ['Listed data rate','10 Gbps two-way transfer in seller image; verify selected sample and host port'],
      ['Reversible connector','USB-C female connection in seller title'],
      ['Listed current','Up to 3A in seller image; verify selected configuration'],
      ['Functions','Data transfer, charging, audio and USB drive use are stated in supplier images; confirm accessory compatibility']
    ],
    packagingClaims:[
      ['Standard MOQ','50 pieces'],
      ['Samples','Sample orders supported; sample terms by quotation'],
      ['0.15 m','US$2.63/piece'],
      ['1.5 m','US$3.57/piece'],
      ['2 m','US$4.52/piece']
    ] },
  { model:'Mini HDMI Male to HDMI Male 8K High-Definition Adapter Cable – For Connecting Cameras and Portable Monitors to TVs or Displays', slug:'/products/hdmi-cables/mini-hdmi-male-to-hdmi-male-8k-cable/', family:'HDMI Cable', interface:'Mini HDMI male to HDMI male', power:'Not applicable', dataRate:'Audio and video transmission; bandwidth not independently verified', video:'Seller image lists up to 8K/60Hz, 4K/240Hz and 2K/240Hz; verify selected length with source and display', material:'Gold-tone connectors, aluminum alloy housing and braided nylon jacket per seller image', lengths:'1 m / 2 m', bestFor:'Connecting a Mini HDMI camera or portable monitor to an HDMI TV or display, subject to port and signal direction compatibility', customization:['MOQ 50 pieces','1 m: US$1.87/piece','2 m: US$2.45/piece'], proofStatus:'Seller-supplied title, four images, MOQ and length prices; resolution and materials require selected-sample confirmation', detailReady:true, cardLabel:'Mini HDMI to HDMI 8K cable', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'1 m',value:'US$1.87/pc'},{label:'2 m',value:'US$2.45/pc'}],
    images:[
      {src:'/images/products/mini-hdmi-male-to-hdmi-male-8k-cable/03-cable.webp',alt:'Mini HDMI to HDMI cable with silver connector housings and black braided jacket on a white background',label:'Product view'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-male-8k-cable/02-connectors.webp',alt:'Gold-tone Mini HDMI and HDMI male connectors on braided cable',label:'Connector view'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-male-8k-cable/01-features.webp',alt:'Mini HDMI to HDMI braided cable with 8K supplier claim and metal connector housings',label:'Feature image'},
      {src:'/images/products/mini-hdmi-male-to-hdmi-male-8k-cable/04-specifications.webp',alt:'Supplier specifications and connector dimension diagram for Mini HDMI to HDMI cable',label:'Supplier specifications'}
    ],
    supplierClaims:[
      ['Connector format','Mini HDMI male to HDMI male'],
      ['Listed resolution','8K/60Hz, 4K/240Hz and 2K/240Hz in seller image; verify on selected cable length and devices'],
      ['Connector finish','Gold plated per seller image'],
      ['Housing','Aluminum alloy per seller image'],
      ['Cable jacket','Braided nylon per seller image']
    ],
    packagingClaims:[
      ['MOQ','50 pieces'],
      ['1 m','US$1.87/piece'],
      ['2 m','US$2.45/piece']
    ] },
  { model:'USB-C Female to USB 3.1 Male Adapter with Keychain, Aluminum Casing, OTG Adapter', slug:'/products/usb-cables/usb-c-female-usb-3-1-male-keychain-adapter/', family:'USB Cable', interface:'USB-A male to USB-C female adapter', power:'Supplier image lists up to 3A and 60W; confirm on selected sample and connected devices', dataRate:'USB 3.1 claim in seller title and image; transfer speed requires selected-sample verification', video:'Not positioned for display output', material:'Aluminum casing as stated by seller', lengths:'Compact adapter; dimensions not supplied', bestFor:'Wholesale USB-A to USB-C adapter programs needing a portable keychain attachment; verify OTG and device compatibility on the selected sample', customization:['MOQ 50 pieces','50–499 pieces: US$0.60/piece','500–999 pieces: US$0.58/piece','1,000+ pieces: US$0.56/piece'], proofStatus:'Seller-supplied title, six images, MOQ and tier prices; electrical, data and OTG claims require selected-sample verification', detailReady:true, cardLabel:'USB-C female keychain adapter', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'50–499 pcs',value:'US$0.60/pc'},{label:'500–999 pcs',value:'US$0.58/pc'},{label:'1,000+ pcs',value:'US$0.56/pc'}],
    usbSelection:{pair:'adapter'},
    images:[
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/01-main.webp',alt:'Four USB-A male to USB-C female keychain adapters with lanyards in black, red, gray and silver',label:'Keychain color options'},
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/02-keyrings.webp',alt:'Four USB-A male to USB-C female adapters with key rings in black, gray, red and silver',label:'Key ring options'},
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/03-colors.webp',alt:'Four USB-A to USB-C female adapters in red, black, pink and silver',label:'Adapter colors'},
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/04-gray.webp',alt:'Gray USB-A male to USB-C female adapter with attached lanyard',label:'Gray adapter view'},
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/05-specifications.webp',alt:'Supplier infographic showing USB-A male to USB-C female connector and listed electrical and data claims',label:'Supplier specifications'},
      {src:'/images/products/usb-c-female-usb-3-1-male-keychain-adapter/06-anti-loss.webp',alt:'Supplier infographic showing adapter colors and keychain attachment design',label:'Anti-loss design'}
    ],
    supplierClaims:[
      ['Connector format','USB-A male to USB-C female'],
      ['Housing','Aluminum casing as stated by seller'],
      ['Attachment','Key ring or lanyard attachment shown in supplied images'],
      ['Listed version','USB 3.1; speed depends on port and selected sample'],
      ['Listed current / power','Up to 3A / 60W in supplier image; verify actual supported configuration'],
      ['OTG','Stated in seller title; verify connected-device compatibility']
    ],
    packagingClaims:[
      ['MOQ','50 pieces'],
      ['50–499 pieces','US$0.60/piece'],
      ['500–999 pieces','US$0.58/piece'],
      ['1,000+ pieces','US$0.56/piece']
    ] },
  { model:'USB 2.0 Male to Type-C Female Adapter – Charging Converter for Apple iPhone 15', slug:'/products/usb-cables/usb-2-0-male-to-type-c-female-adapter-iphone-15/', family:'USB Cable', interface:'USB-A male to USB-C female adapter', power:'Charging support; output depends on the connected charger and cable', dataRate:'USB 2.0; image states 480 Mbps, pending selected-sample verification', video:'Not positioned for display output', material:'Metal-look housing; exact material requires confirmation', lengths:'20 × 14 × 6 mm shown in supplied dimension image', bestFor:'USB-A chargers or computer ports connecting to USB-C cables for iPhone 15 accessory programs; confirm charger, cable and device compatibility before ordering', customization:['Large stock available, quantity subject to confirmation','1–99 pieces: US$0.45/piece reference price only; orders below 100 pieces are not accepted','100–499 pieces: US$0.42/piece','500+ pieces: US$0.39/piece'], proofStatus:'Title, six images, dimensions, tier prices and stock statement supplied by seller; performance and device compatibility require sample verification', detailReady:true, cardLabel:'USB-A to USB-C adapter', cardFacts:[{label:'1–99 pcs',value:'US$0.45/pc*'},{label:'100–499 pcs',value:'US$0.42/pc'},{label:'500+ pcs',value:'US$0.39/pc'},{label:'Stock',value:'Large stock available'}],
    usbSelection:{pair:'adapter'},
    images:[
      {src:'/images/products/usb-a-male-usb-c-female-adapter/01-silver.webp',alt:'Silver USB-A male to USB-C female adapter shown from two angles',label:'Silver product view'},
      {src:'/images/products/usb-a-male-usb-c-female-adapter/02-features.webp',alt:'USB-A to USB-C adapter supplier image with charging and data feature claims',label:'Supplied feature image'},
      {src:'/images/products/usb-a-male-usb-c-female-adapter/03-colors.webp',alt:'USB-A to USB-C female adapter shown in seven housing colors',label:'Color options'},
      {src:'/images/products/usb-a-male-usb-c-female-adapter/04-use-cases.webp',alt:'USB-A to USB-C adapter use case illustration with computers and mobile devices',label:'Use cases'},
      {src:'/images/products/usb-a-male-usb-c-female-adapter/05-black.webp',alt:'Black USB-A male to USB-C female adapter shown from two angles',label:'Black product view'},
      {src:'/images/products/usb-a-male-usb-c-female-adapter/06-dimensions.webp',alt:'USB-A to USB-C adapter dimension illustration showing 20 mm by 14 mm by 6 mm',label:'Dimensions'}
    ],
    supplierClaims:[
      ['Connector format','USB-A male to USB-C female'],
      ['Listed USB version','USB 2.0; performance to be confirmed on selected sample'],
      ['Dimensions','20 × 14 × 6 mm shown in supplied image'],
      ['Color options','Seven colors shown in supplied image; availability by quotation'],
      ['Compatibility','iPhone 15 charging application stated by seller; verify connected charger and cable']
    ],
    packagingClaims:[
      ['1–99 pieces reference tier','US$0.45/piece; orders below 100 pieces are not accepted'],
      ['100–499 pieces','US$0.42/piece'],
      ['500+ pieces','US$0.39/piece'],
      ['Stock','Large stock available; confirm current quantity before order']
    ] },
  { model:'USB4 40Gbps 100W PD Short FPC Cable (13cm, E-Marker)', slug:'/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/', family:'USB Cable', interface:'USB-C to USB-C short FPC cable for laptop, power bank and phone accessory programs', power:'100W PD and E-Marker', dataRate:'USB4 40Gbps and product images', video:'Not positioned for display output in reference specification sheet', material:'FPC short cable format', lengths:'13 cm', bestFor:'Laptop, power-bank, phone, portable-device and private-label accessory programs needing a compact short USB-C cable with 40Gbps and 100W', customization:['MOQ 100 pcs','US$2.00 / piece','Custom packaging supported','Custom logo supported','Packaging artwork, logo method and carton details by quotation'], proofStatus:'Reference title, product images, MOQ and unit price captured', detailReady:true, cardLabel:'USB4 40Gbps short cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'Price',value:'US$2.00 / piece'},{label:'Length',value:'13 cm'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true, gbps:40},
    images:[
      {src:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/01-main.webp',alt:'USB4 40Gbps Type-C short FPC cable product image with black flexible cable body and purple connector housings',label:'Product view'},
      {src:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/02-40gbps-transfer.webp',alt:'Short USB-C cable transferring data to a laptop with 40Gbps speed',label:'Data transfer'},
      {src:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/03-short-cable.webp',alt:'Type-C to Type-C short cable image with 40Gbps marking and compact loop shape',label:'Short cable'},
      {src:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/04-phone-qc-charge.webp',alt:'Short USB-C cable connected to a phone with Type-C QC charge',label:'Phone charging'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'User-supplied MOQ and unit price are recorded for RFQ review and should be reconfirmed before order.',image:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/01-main.webp',alt:'USB4 40Gbps short FPC cable product view'},
      {title:'Data',value:'USB4 40Gbps',note:'40Gbps wording is reproduced from reference specifications',image:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/02-40gbps-transfer.webp',alt:'40Gbps transfer with laptop'},
      {title:'Power',value:'100W PD E-Marker',note:'100W PD and E-Marker are per the reference specification',image:'/images/products/usb4-40gbps-fpc-short-data-cable-13cm/04-phone-qc-charge.webp',alt:'Phone charging for short USB-C cable'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Product title','USB4 40Gbps FPC Short Data Cable 13cm 100W PD E-Marker Fast Charging Type-C Cord for Laptop Power Bank Phone'],
      ['Connector','USB-C to USB-C / Type-C to Type-C short cable'],
      ['Cable format','FPC short data cable'],
      ['Length','13 cm'],
      ['Listed data','USB4 40Gbps'],
      ['Listed power','100W PD'],
      ['E-Marker','Integrated E-Marker smart chip for 100W PD / 40Gbps'],
      ['Use cases','Laptop, power bank and phone'],
      ['Custom logo','Supported by reference terms'],
      ['Custom packaging','Supported by reference terms']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['Unit price','US$2.00 / piece'],
      ['Commercial note','MOQ, price, logo and packaging terms should be reconfirmed before order approval']
    ] },
  { model:'YBD-L421D USB-A to USB-C Cable', slug:'/products/usb-cables/usb-c-fast-charging-cable/', family:'USB Cable', interface:'USB-A to USB-C', power:'Supplier lists 6A / 66W', dataRate:'Charging + data transmission; data rate not stated', video:'Not positioned for display output', material:'PVC jacket, pure copper conductor, braided shielding', lengths:'1 m / 2 m', bestFor:'Mobile-device charging cable ranges, wholesale programs and private-label evaluation', customization:['White color','1 m / 2 m','Packaging by project','Logo / shell options require confirmation'], proofStatus:'Factory reference captured; electrical, protocol, compliance and commercial claims require source documents', detailReady:true, cardFacts:[{label:'Power',value:'6A / 66W'},{label:'Build',value:'PVC · copper · braid'},{label:'Length',value:'1 m / 2 m'}],
    usbSelection:{pair:'ac', watts:66},
    images:[
      {src:'/images/products/jl-l421d/01-main-clean.webp',alt:'White USB-A to USB-C cable YBD-L421D on a white background',label:'Product view'},
      {src:'/images/products/jl-l421d/02-feature.webp',alt:'Supplier product image showing the white USB-A to USB-C cable',label:'Cable format'},
      {src:'/images/products/jl-l421d/03-detail.webp',alt:'Supplier application image illustrating charging and data use',label:'Listed use'},
      {src:'/images/products/jl-l421d/04-cable.webp',alt:'Close-up product reference image of the USB-C connector and strain relief',label:'Connector detail'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Good Quality 6A 66W USB Type C Cable Wire for Mobile Phone Fast Charging USB C Data Cable'],
      ['Model number','YBD-L421D'],
      ['Brand name','YBD Global'],
      ['Product name','6A fast Charging cable'],
      ['USB type','Standard'],
      ['Connectors','USB 2.0 Connector; listing images show USB-A to USB-C'],
      ['Type','type-c usb cable; Usb Cable for Iphone; Fast charging cable'],
      ['Function','6A Fast Charging; Charging + Data transmission'],
      ['Feature','Fast Charging Speed'],
      ['Current / power','6A / 66W'],
      ['Material / jacket','PVC / PVC'],
      ['Conductor','Pure Copper'],
      ['Shielding','Braid'],
      ['Color','White'],
      ['Cable length','1 m / 2 m'],
      ['Use','mobile phone; for android; Multifunction; Video Game Player'],
      ['Usage','Mobile Phone USB Charging Cable'],
      ['Private mold','No'],
      ['Place of origin','Guangdong, China'],
      ['Certification','CE; FCC; RoHS — available upon RFQ'],
      ['Warranty','12 months — confirmed by quotation']
    ],
    packagingClaims:[
      ['Listing price / MOQ snapshot','US$0.36–0.42; minimum order 200 pieces — reconfirm by quotation'],
      ['Selling units','Single item'],
      ['Single package size','23 × 17 × 3 cm'],
      ['Single gross weight','0.1 kg'],
      ['Lead time: 1–300 pieces','7 days — current quotation confirmation required'],
      ['Lead time: over 300 pieces','To be negotiated']
    ] },
  { model:'PD 60W USB-C to USB-C Eco-Friendly TPE Cable (1m / 2m)', slug:'/products/usb-cables/usb-c-to-usb-c-pd-cable/', family:'USB Cable', interface:'USB-C to USB-C', power:'Supplier lists PD60W charging; 100W option requires quotation confirmation', dataRate:'Supplier description lists charging + data transfer and 480 Mbps', video:'Not positioned for display output', material:'ABS / PVC connector construction, tinned-copper conductor, nylon / PVC braided jacket', lengths:'1 m / 2 m', bestFor:'iPhone 15/16, USB-C mobile-device, tablet, power-bank and private-label charging-cable programs', customization:['MOQ 100 pieces for standard order','1 m: US$0.32/piece','2 m: US$0.45/piece','Retail box packaging: add US$0.15/piece (from 1,000 pieces)','Custom logo supported'], proofStatus:'Factory reference captured; current length prices and packaging add-on supplied by seller; PD60W, data, durability, compliance and logo claims require source documents or order confirmation', detailReady:true, cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'1 m',value:'US$0.32/pc'},{label:'2 m',value:'US$0.45/pc'},{label:'Retail box',value:'+$0.15/pc'}],
    usbSelection:{pair:'cc', watts:60, pd:true, gbps:0.48},
    images:[
      {src:'/images/products/pd60w-100w-braided/01-main.webp',alt:'White braided USB-C to USB-C cable on a white background',label:'Product view'},
      {src:'/images/products/pd60w-100w-braided/02-feature.webp',alt:'Product reference image illustrating the 60W charging option',label:'Listed 60W option'},
      {src:'/images/products/pd60w-100w-braided/03-detail.webp',alt:'Product reference image illustrating charging and data transfer',label:'Listed data function'},
      {src:'/images/products/pd60w-100w-braided/07-pastel-color-options.webp',alt:'Pastel braided USB-C to USB-C cable color options on a white background',label:'Pastel color options'},
      {src:'/images/products/pd60w-100w-braided/08-coiled-color-set.webp',alt:'Coiled braided USB-C to USB-C cable color set arranged on a wood surface',label:'Coiled color set'},
      {src:'/images/products/pd60w-100w-braided/09-retail-box-1m.png',alt:'Two white USB-C Charge Cable retail boxes labeled 1m, photographed in front of shipping cartons',label:'1 m retail box packaging'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Super Fast PD60W Charging for iPhone USB-C Cable'],
      ['Model number','Not stated in the supplied listing fields'],
      ['Brand name','YBD Global'],
      ['Product name','PD60W Fast Charging Cable'],
      ['USB type','type-c to type-c'],
      ['Interface','Type-C Interface'],
      ['Connectors','Nickel Plated; Type-C'],
      ['Type','type-c usb cable; Usb Cable; Fast charging cable'],
      ['Function','Charging + Data Transfer'],
      ['Listed power options','PD 60W; 100W option requires quotation confirmation'],
      ['Listed data description','480 Mbps in supplier description — test confirmed by selected SKU'],
      ['Material','ABS; Nylon; PVC'],
      ['Additional material entry','PVC + Copper Wire'],
      ['Conductor','Tinned Copper'],
      ['Jacket','Nylon; PVC'],
      ['Jacket material','PVC Weaving'],
      ['Color options','White 60W option'],
      ['Cable length','1 m (3.28 ft) / 2 m (6.56 ft)'],
      ['Use','Smart Watch; Tablet; Power Bank; mobile phone'],
      ['Usage','Mobile phone'],
      ['Keywords','Type-C to Type-C Fast Charging Cable; iPhone USB-C charging cable'],
      ['Place of origin','Guangdong, China'],
      ['Package','Retail box packaging shown for 1 m; add US$0.15/piece from 1,000 pieces'],
      ['Warranty','12 months / 1 year — confirmed by quotation'],
      ['Certificate listings','FCC; RoHS; CE; EN 55032 — model scope and available upon RFQ'],
      ['Durability description','Supplier description mentions braided durability and bend testing — report pending'],
      ['Custom logo','Supported'],
      ['Custom packaging','Retail box add-on US$0.15/piece from 1,000 pieces; confirm artwork, box type, barcode and carton mark']
    ],
    packagingClaims:[
      ['Current order terms','MOQ 100 pieces. Cable only: 1 m US$0.32/piece; 2 m US$0.45/piece. Retail box packaging adds US$0.15/piece from 1,000 pieces.'],
      ['Selling units','Single item'],
      ['Single package size','10 × 10 × 5 cm'],
      ['Single gross weight','0.1 kg'],
      ['Lead time: 1–10,000 pieces','7 days — current quotation confirmation required'],
      ['Lead time: over 10,000 pieces','To be negotiated']
    ] },
  { model:'Premium Quality PD 100W Type C to Type C Fast Data Cable', slug:'/products/usb-cables/premium-100w-type-c-to-type-c-fast-data-cable/', family:'USB Cable', interface:'Type-C to Type-C / USB-C to USB-C cable for mobile phones, notebooks, laptops and USB-C device programs', power:'PD 100W and 5A fast charging', dataRate:'Fast data cable wording and USB 3.0 connector supported', video:'Not positioned for display output', material:'Nylon braided jacket, aluminum-alloy shell and pure copper conductor', lengths:'1 m / 2 m', bestFor:'Mobile-phone, notebook, laptop, MacBook and USB-C accessory programs that need low MOQ, private-label logo and custom packaging review', customization:['MOQ 100 pcs','1 m: US$0.85 / piece','2 m: US$1.20 / piece','Custom logo supported','Custom packaging supported','1 m / 2 m options by quotation'], proofStatus:'Reference title, parameter screenshot, commercial terms and product images captured', detailReady:true, cardLabel:'100W 5A Type-C cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'1 m',value:'US$0.85 / piece'},{label:'2 m',value:'US$1.20 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true},
    images:[
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/05-product-view.webp',alt:'USB-C to USB-C braided cable product view on a white background',label:'Clean product view'},
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/01-main.webp',alt:'Black braided USB-C to USB-C 100W data cable with blue aluminum connector housings',label:'Product view'},
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/04-fast-charge.webp',alt:'100W fast charge for the braided Type-C to Type-C cable',label:'100W fast charge'},
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/03-macbook-charging.webp',alt:'Braided USB-C cable connected to a wall charger and notebook with 100W high-power',label:'Notebook charging'},
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/02-loop-sr-braided.webp',alt:'Supplier durability comparison image for loop strain relief braided cable design',label:'Loop strain relief'},
      {src:'/images/products/premium-100w-type-c-to-type-c-cable/07-parameters.webp',alt:'Reference parameter table for 100W Type-C to Type-C cable with 5A fast charging',label:'Parameter table'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/premium-100w-type-c-to-type-c-cable/05-product-view.webp',alt:'USB-C to USB-C braided cable product view'},
      {title:'Charging',value:'100W / 5A',note:'The request and product reference images list PD 100W and 5A fast charging',image:'/images/products/premium-100w-type-c-to-type-c-cable/04-fast-charge.webp',alt:'100W fast charge product reference image'},
      {title:'OEM packaging',value:'Logo + packaging',note:'Custom logo and custom packaging are supported by project; artwork, marking method, box type, barcode and carton mark need approval.',image:'/images/products/premium-100w-type-c-to-type-c-cable/03-macbook-charging.webp',alt:'USB-C cable notebook charging image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Premium Quality PD 100W Type c to Type c Fast Data Cable, 5A Usb c Fast Charging Cable for Mobiles Notebook'],
      ['Product name','100W Type C to Type C Cable'],
      ['Product format','Type-C to Type-C / USB-C to USB-C fast data and charging cable'],
      ['USB type','Standard'],
      ['Function','5A Fast Charging'],
      ['Power','PD 100W and product reference images'],
      ['Connectors','USB 3.0 Connector, USB C Connector'],
      ['Type','type-c usb cable, Fast charging cable'],
      ['Material','Nylon, Aluminum Alloy; additional material entry lists Aluminium + Nylon Braid'],
      ['Conductor','Pure Copper'],
      ['Shielding','Non-Shielded per supplied parameter table'],
      ['Jacket','Nylon'],
      ['Private mold','Yes'],
      ['Brand Name','OEM'],
      ['Model number','NSCB1008'],
      ['Optional Length','1m | 2m'],
      ['Use','MP3 / MP4 player, video game player, mobile phone, Android, iOS and tablet wording in supplied parameter table'],
      ['Application','Mobile phone and electronic product wording in supplied parameter table'],
      ['Certification','RoHS; document scope pending'],
      ['Place of origin','Guangdong, China'],
      ['Compatibility','Cellphone, MacBooks, laptop/MacBook and Type-C device use']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['Price: 1 m','US$0.85 / piece'],
      ['Price: 2 m','US$1.20 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Custom packaging supported'],
      ['Customization','Branding and package artwork by project; confirm logo position, marking method, box type, barcode and carton mark'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'100W 5A Double 90° Elbow USB-C to USB-C Braided Cable', slug:'/products/usb-cables/100w-pd-double-elbow-usb-c-to-c-cable/', family:'USB Cable', interface:'90-degree double elbow USB-C to USB-C cable for tablet, computer and mobile-device accessory programs', power:'PD 100W and 5A fast charging', dataRate:'Fast charging data cable supported', video:'Not positioned for display output', material:'Nylon braided cable jacket; purple and black 90-degree connector housing', lengths:'0.5 m / 1 m / 2 m', bestFor:'Tablet, computer, notebook, mobile gaming and private-label USB-C cable programs that need a 90-degree double elbow cable format', customization:['MOQ 50 pcs','0.5 m: US$1.30 / piece','1 m: US$1.45 / piece','2 m: US$1.80 / piece','Custom logo supported','Length and logo details by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'90-degree 100W cable', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.5 m',value:'US$1.30 / piece'},{label:'1 m',value:'US$1.45 / piece'},{label:'2 m',value:'US$1.80 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true, shape:'elbow'},
    images:[
      {src:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/01-main.webp',alt:'Purple and black double elbow USB-C to USB-C nylon braided cable on a white background',label:'Product view'},
      {src:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/02-100w-flash-charging.webp',alt:'100W fast charging and 90-degree elbow USB-C cable feature',label:'100W feature'},
      {src:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/03-gaming-elbow-use.webp',alt:'90-degree USB-C elbow cable connected to a mobile phone during gaming use',label:'Gaming elbow use'},
      {src:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/04-pd100w-feature.webp',alt:'PD 100W fast charging cable image with double elbow USB-C connector design',label:'PD 100W'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/01-main.webp',alt:'Double elbow USB-C to USB-C braided cable product view'},
      {title:'90-degree format',value:'Double elbow',note:'The reference product views show both USB-C connector ends in a 90-degree elbow format for tablet, computer and mobile-use review.',image:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/03-gaming-elbow-use.webp',alt:'90-degree USB-C elbow cable connected to a mobile phone'},
      {title:'Charging',value:'100W / 5A',note:'The request and product reference images list PD 100W and 5A fast charging',image:'/images/products/100w-pd-double-elbow-usb-c-to-c-cable/04-pd100w-feature.webp',alt:'PD 100W double elbow USB-C cable product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','5A 100W PD Double Elbow 90 Degree USB C to C Fast Charging Data Cable Nylon Braided Charger Cable for Tablets and Computers'],
      ['Product format','Double elbow 90-degree USB-C to USB-C fast charging data cable'],
      ['Function','5A / 100W PD fast charging and product reference images'],
      ['Connectors','USB-C to USB-C / C-to-C connector format'],
      ['Design','90-degree double elbow connector design'],
      ['Material','Nylon braided charger cable'],
      ['Color','Purple connector housings with black braided cable'],
      ['Use','Tablets and computers; mobile phone gaming use'],
      ['Optional length','0.5 m / 1 m / 2 m'],
      ['Logo support','Custom logo supported'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market'],
      ['Place of origin','Confirmed per project configuration and formal quotation']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.5 m','US$1.30 / piece'],
      ['Price: 1 m','US$1.45 / piece'],
      ['Price: 2 m','US$1.80 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Confirmed per project configuration and formal quotation; confirm by project if required'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'PD 100W 5A QC4.0 USB-C to USB-C Nylon Braided Cable', slug:'/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/', family:'USB Cable', interface:'USB-C to USB-C / Type-C to Type-C cable for laptop, phone and tablet accessory programs', power:'PD 100W, 5A and QC4.0', dataRate:'Type-C data cable supported', video:'Not positioned for display output', material:'Braided nylon cable jacket; purple metal-look connector housing', lengths:'0.5 m / 1 m / 2 m / 3 m', bestFor:'Laptop, tablet, phone, notebook, wholesale and private-label USB-C cable programs needing 100W charging and low-MOQ logo review', customization:['MOQ 50 pcs','0.5 m: US$1.10 / piece','1 m: US$1.35 / piece','2 m: US$1.75 / piece','3 m: US$2.10 / piece','Custom logo supported','Length and logo details by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'PD 100W braided C-to-C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.5 m',value:'US$1.10 / piece'},{label:'1 m',value:'US$1.35 / piece'},{label:'2 m',value:'US$1.75 / piece'},{label:'3 m',value:'US$2.10 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true},
    images:[
      {src:'/images/products/pd-100w-usb-c-to-c-braided-cable/02-clean-white.webp',alt:'Clean product image of a black braided USB-C to USB-C fast charging cable with purple connector housings',label:'Clean product view'},
      {src:'/images/products/pd-100w-usb-c-to-c-braided-cable/01-main.webp',alt:'PD 100W USB-C to USB-C braided nylon cable with purple connector housings and QC4.0 feature text',label:'Product feature view'},
      {src:'/images/products/pd-100w-usb-c-to-c-braided-cable/03-device-compatibility.webp',alt:'PD 100W USB-C cable compatibility for phones, tablets and notebooks',label:'Device compatibility'},
      {src:'/images/products/pd-100w-usb-c-to-c-braided-cable/04-100w-5a-feature.webp',alt:'100W fast charging data cable and 5A high current',label:'100W and 5A'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/pd-100w-usb-c-to-c-braided-cable/02-clean-white.webp',alt:'USB-C to USB-C braided cable product view'},
      {title:'Charging',value:'100W / 5A',note:'The reference specifications list PD 100W, 5A and QC4.0',image:'/images/products/pd-100w-usb-c-to-c-braided-cable/04-100w-5a-feature.webp',alt:'100W fast charging and 5A high current product reference image'},
      {title:'OEM logo',value:'Logo supported',note:'Custom logo can be reviewed by project; confirm artwork, placement and marking method before sample approval.',image:'/images/products/pd-100w-usb-c-to-c-braided-cable/03-device-compatibility.webp',alt:'PD 100W USB-C cable compatibility product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','PD 100W USB C to C Fast Charging Cable 5A QC4.0 Braided Nylon Type C Data Cable for Laptop Phone Tablet'],
      ['Product format','USB-C to USB-C / Type-C to Type-C fast charging data cable'],
      ['Function','PD 100W, 5A and QC4.0 fast charging'],
      ['Connectors','USB-C to USB-C / C-to-C connector format'],
      ['Material','Braided nylon cable jacket'],
      ['Color','Purple connector housings with black braided cable'],
      ['Use','Laptop, phone and tablet; notebooks and mobile phones'],
      ['Optional length','0.5 m / 1 m / 2 m / 3 m'],
      ['Logo support','Custom logo supported'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market'],
      ['Place of origin','Confirmed per project configuration and formal quotation']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.5 m','US$1.10 / piece'],
      ['Price: 1 m','US$1.35 / piece'],
      ['Price: 2 m','US$1.75 / piece'],
      ['Price: 3 m','US$2.10 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Confirmed per project configuration and formal quotation; confirm by project if required'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'Durable PD 100W USB-C to USB-C Nylon Braided Data Cable', slug:'/products/usb-cables/durable-pd-100w-nylon-braided-usb-c-cable/', family:'USB Cable', interface:'USB-C to USB-C / Type-C to Type-C cable for mobile-phone, tablet and private-label charging programs', power:'PD 100W fast charging supported', dataRate:'Data transmission supported', video:'Not positioned for display output; product video supplied as media reference for appearance and use review', material:'Nylon braided cable jacket; white connector housings', lengths:'1 m / 2 m', bestFor:'Mobile-phone, tablet, laptop accessory and private-label USB-C to USB-C cable programs needing 100W charging, braided construction and custom-logo review', customization:['MOQ 500 pcs','1 m: US$0.67 / piece','2 m: US$0.98 / piece','Custom logo supported','Packaging and artwork details by project'], proofStatus:'Reference title, commercial terms, product images and video captured', detailReady:true, cardLabel:'Durable 100W C-to-C', cardFacts:[{label:'MOQ',value:'500 pcs'},{label:'1 m',value:'US$0.67 / piece'},{label:'2 m',value:'US$0.98 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true},
    images:[
      {src:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/02-clean-product.webp',alt:'White nylon braided USB-C to USB-C cable with 100W label and two USB-C connectors',label:'Clean product view'},
      {src:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/01-main.webp',alt:'100W dual USB-C braided cable with white connector and blue braided cable',label:'Product feature view'},
      {src:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/03-100w-fast-charge.webp',alt:'100W super fast charging for Type-C to Type-C braided cable',label:'100W charging'},
      {src:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/04-device-use.webp',alt:'USB-C to USB-C braided cable connected between laptop and power bank with 100W fast charging',label:'Device use'}
    ],
    media:{videoSrc:'/videos/products/durable-pd-100w-nylon-braided-usb-c-cable/01-demo.mp4',poster:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/02-clean-product.webp',title:'Durable PD 100W USB-C braided cable product video',note:'User-supplied product video is included for appearance and use review. Video content remains a media reference; power, data and durability claims still require selected-SKU evidence.'},
    featureHighlights:[
      {title:'Order terms',value:'MOQ 500 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/02-clean-product.webp',alt:'White USB-C to USB-C braided cable product view'},
      {title:'Charging',value:'PD 100W',note:'100W wording is reproduced from reference specifications',image:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/03-100w-fast-charge.webp',alt:'100W fast charging product reference image'},
      {title:'OEM logo',value:'Logo supported',note:'Custom logo can be reviewed by project',image:'/images/products/durable-pd-100w-nylon-braided-usb-c-cable/04-device-use.webp',alt:'USB-C cable connected to laptop and power bank'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Durable PD 100W Nylon Braided USB-C to USB-C Fast Charging Cable with Data Transmission for Mobile Phones & Tablets'],
      ['Product format','USB-C to USB-C / Type-C to Type-C braided fast charging cable'],
      ['Power','PD 100W and'],
      ['Data','Data transmission; exact USB version and data rate not provided'],
      ['Material','Nylon braided cable and'],
      ['Use','Mobile phones and tablets; laptop and power-bank use'],
      ['Length options','1 m and 2 m'],
      ['Color','White connector housings and light braided cable'],
      ['Logo support','Custom logo supported for OEM / ODM programs'],
      ['Video media','User-supplied MP4 product video included for review; not a certification or performance test'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','500 pcs'],
      ['1 m price','US$0.67 / piece'],
      ['2 m price','US$0.98 / piece'],
      ['Logo support','Custom logo supported'],
      ['Customization','Confirm logo position, marking method, package artwork, barcode and carton mark by quotation'],
      ['Packaging','Neutral polybag / kraft box or custom OEM retail color box with barcode'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'100W Smart Power-Off USB-C Braided Cable with LED Indicator', slug:'/products/usb-cables/burgundy-smart-power-off-100w-usbc-cable/', family:'USB Cable', interface:'USB-C to USB-C', power:'100W rating shown on supplied product image; verify with selected sample and compatible charger/device', dataRate:'Not specified', video:'Not applicable', material:'Burgundy braided cable and metal-look connector housings shown in supplied images', lengths:'1 m / 2 m', bestFor:'Burgundy USB-C to USB-C cable programs seeking an LED indicator and smart power-off function, subject to selected-sample confirmation', customization:['Burgundy finish','MOQ 50 pieces','1 m: US$1.15 / piece','2 m: US$1.45 / piece'], proofStatus:'User-supplied images, title, MOQ, lengths and prices; 100W output, LED behavior and power-off logic require selected-sample verification', detailReady:true, cardLabel:'Burgundy 100W smart power-off C-to-C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'1 m',value:'US$1.15/pc'},{label:'2 m',value:'US$1.45/pc'},{label:'Color',value:'Burgundy'}],
    usbSelection:{pair:'cc',watts:100,shape:'cutoff'},
    images:[
      {src:'/images/products/burgundy-smart-power-off-100w-usbc-cable/01-burgundy-cable.webp',alt:'Burgundy braided USB-C to USB-C cable with LED indicator on a white background',label:'Product view'},
      {src:'/images/products/burgundy-smart-power-off-100w-usbc-cable/02-power-off-feature.webp',alt:'Supplier graphic showing burgundy USB-C cable and auto power-off claim',label:'Feature graphic'},
      {src:'/images/products/burgundy-smart-power-off-100w-usbc-cable/03-overnight-charging.webp',alt:'Supplier graphic showing burgundy USB-C cable connected to a phone',label:'Usage graphic'},
      {src:'/images/products/burgundy-smart-power-off-100w-usbc-cable/04-promotional-graphic.webp',alt:'Supplier promotional graphic showing burgundy USB-C connector',label:'Promotional graphic'}
    ],
    featureHighlights:[
      {title:'Color and construction',value:'Burgundy braid',note:'The supplied product images show the burgundy finish; internal construction requires sample confirmation.',image:'/images/products/burgundy-smart-power-off-100w-usbc-cable/01-burgundy-cable.webp',alt:'Burgundy braided USB-C cable on white background'},
      {title:'Charging function',value:'LED indicator and smart power-off',note:'100W, indicator and automatic power-off are supplier image claims; confirm charging behavior on the selected sample.',image:'/images/products/burgundy-smart-power-off-100w-usbc-cable/02-power-off-feature.webp',alt:'Supplier feature graphic for the burgundy USB-C cable'}
    ],
    sourceSnapshot:'User-provided four product graphics and commercial terms for a burgundy USB-C cable; no formal datasheet or independent function test supplied.',
    supplierClaims:[
      ['Connector format','USB-C male to USB-C male'],
      ['Color','Burgundy'],
      ['Cable jacket','Braided appearance shown in supplied images'],
      ['Rated power','100W shown on product image; verify with selected sample and compatible equipment'],
      ['LED and power-off','Shown or stated in supplied promotional images; operating conditions require selected-sample confirmation'],
      ['Data transfer','Not specified in supplied material']
    ],
    packagingClaims:[
      ['MOQ','50 pieces'],
      ['1 m price','US$1.15 / piece'],
      ['2 m price','US$1.45 / piece'],
      ['Packaging','Confirm packaging configuration in quotation']
    ] },
  { model:'100W Smart Power-Off USB-C Braided Cable with LED Indicator', slug:'/products/usb-cables/smart-power-off-100w-breathing-light-usb-c-cable/', family:'USB Cable', interface:'USB-C to USB-C / Type-C to Type-C smart power-off cable for Android tablet, laptop and mobile-device accessory programs', power:'100W super-fast charging, smart power-off and breathing light supported', dataRate:'Type-C data cable wording supplied', video:'Not positioned for display output in reference specification sheet', material:'Nylon braided jacket, alloy-look connector shell, pure copper conductor and braid shielding per supplied screenshot', lengths:'1 m / 1.5 m / 2 m; customized length in parameter screenshot requires quotation confirmation', bestFor:'Tablet, laptop, Android Type-C device and private-label USB-C cable programs needing 100W charging, breathing-light appearance and smart power-off review', customization:['MOQ 50 pcs','1 m: US$1.28 / piece','1.5 m: US$1.50 / piece','2 m: US$1.60 / piece','Customized logo per supplied screenshot','OPP polybag in supplied screenshot; final packaging by project'], proofStatus:'Reference title, commercial terms, product images and parameter screenshot captured', detailReady:true, cardLabel:'Smart power-off 100W C-to-C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'1 m',value:'US$1.28 / piece'},{label:'1.5 m',value:'US$1.50 / piece'},{label:'2 m',value:'US$1.60 / piece'}],
    usbSelection:{pair:'cc', watts:100, shape:'cutoff'},
    images:[
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/01-main.webp',alt:'Blue connector nylon braided USB-C to USB-C 100W cable with breathing light',label:'Product view'},
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/02-triple-reinforcement.webp',alt:'triple structure reinforcement and high-density weave for the 100W cable',label:'Reinforcement'},
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/03-smart-power-off.webp',alt:'smart power-off and 100W super fast charging cable color options',label:'Smart power-off'},
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/04-type-c-device-use.webp',alt:'USB-C cable connected to a Type-C device with breathing light and current battery level',label:'Type-C device use'},
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/05-fast-charging-cue.webp',alt:'Close-up of 100W breathing light USB-C connector with smart fast charging mountain visual',label:'Fast charging'},
      {src:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/06-parameter-table.webp',alt:'Parameter table for smart power-off fast charging cable listing Type-C, nylon braiding, pure copper and OPP polybag',label:'Parameter table'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/01-main.webp',alt:'Smart power-off 100W USB-C cable product view'},
      {title:'Function',value:'Power-off + breathing light',note:'Smart power-off, breathing light and E-marker chipset wording is reproduced from reference specification sheet; confirm behavior by selected sample.',image:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/03-smart-power-off.webp',alt:'Smart power-off product reference image'},
      {title:'Construction',value:'Nylon braid',note:'Supplied images emphasize high-density weave, 10,000+ bends and nylon braiding; durability claims need test evidence upon quotation confirmation.',image:'/images/products/smart-power-off-100w-breathing-light-usb-c-cable/02-triple-reinforcement.webp',alt:'Triple reinforcement product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Smart Power-Off 100W Super-Fast Charging Nylon Braided Type-C Data Cable with Breathing Light for 16/17 Android Tablets Laptops'],
      ['Product name','Smart Power-off Fast Charging Cable'],
      ['Product format','Dual Type-C / USB-C to USB-C data cable'],
      ['USB type','Type-C'],
      ['Function','Fast charging, smart power-off and breathing light per supplied parameter screenshot'],
      ['Power','100W; one image appears to contain a 1100w typo and is not used as a verified claim'],
      ['E-marker','E-marker chipset per supplied parameter screenshot'],
      ['Material','Nylon braiding; pure copper conductor; braid shielding; nylon braiding jacket per supplied screenshot'],
      ['Color options','Blue / black / purple / white per supplied screenshot'],
      ['Length options','1 m / 1.5 m / 2 m / customized per supplied screenshot'],
      ['Compatibility','Type-C port, Android tablets and laptops'],
      ['Private mold','Yes per supplied screenshot'],
      ['Logo','Customized logo per supplied screenshot'],
      ['Brand name','YBD per supplied screenshot'],
      ['Source boundary','100W, smart power-off, breathing-light behavior, E-marker implementation, durability and compatibility claims require selected-model evidence']
    ],
    packagingClaims:[
      ['MOQ','50 pieces for current quotation; screenshot also shows 10 pcs and should be treated as older/source-sheet until reconfirmed'],
      ['Price: 1 m','US$1.28 / piece'],
      ['Price: 1.5 m','US$1.50 / piece'],
      ['Price: 2 m','US$1.60 / piece'],
      ['Packing','OPP polybag per supplied screenshot'],
      ['Logo support','Customized logo'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'100W Smart Auto-Cutoff USB-A to USB-C Fast Charging Cable', slug:'/products/usb-cables/100w-smart-auto-cutoff-usb-a-to-type-c-cable/', family:'USB Cable', interface:'USB-A to Type-C / USB-A to USB-C smart auto-cutoff cable for Huawei, Android and fast-charging accessory programs', power:'100W super fast charging, smart power-off / auto-cutoff, temperature protection and device-safe supported', dataRate:'Data cable and data transfer wording supplied', video:'Not positioned for display output in reference specification sheet', material:'Aluminum-alloy body', lengths:'1 m / 2 m', bestFor:'Huawei, Android, Type-C mobile-device, retail accessory and private-label cable programs needing 100W charging, smart auto-cutoff review and logo customization', customization:['MOQ 50 pcs','1 m: US$0.70 / piece','2 m: US$0.88 / piece','Custom logo supported','Packaging and artwork details by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'100W auto-cutoff USB-A to C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'1 m',value:'US$0.70 / piece'},{label:'2 m',value:'US$0.88 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'ac', watts:100, shape:'cutoff'},
    images:[
      {src:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/01-main-white.webp',alt:'100W smart power-off USB-A to Type-C cable with fast charging and device-safe',label:'Product view'},
      {src:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/02-auto-cutoff-phone.webp',alt:'smart auto-cutoff cable charging a phone with charging stages and auto top-up',label:'Auto-cutoff'},
      {src:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/03-aluminum-cooling.webp',alt:'aluminum alloy body cooling for 100W smart power-off cable',label:'Cooling body'},
      {src:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/04-fast-charging-data.webp',alt:'USB to Type-C universal interface with 100W charging and data transfer',label:'Charging + data'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/01-main-white.webp',alt:'100W smart auto-cutoff USB-A to Type-C cable product view'},
      {title:'Auto-cutoff',value:'Smart power-off',note:'Auto-cutoff, top-up and charging-stage wording is reproduced from reference product views; confirm the actual charging logic by selected sample.',image:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/02-auto-cutoff-phone.webp',alt:'Auto-cutoff phone charging product reference image'},
      {title:'Compatibility',value:'Huawei / Android',note:'Huawei, Android and 17/18 compatibility are treated as listing until charger, device and protocol behavior are tested.',image:'/images/products/100w-smart-auto-cutoff-usb-a-to-type-c-cable/04-fast-charging-data.webp',alt:'100W charging and data transfer product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','100W Smart Auto-Cutoff Data Cable – Compatible with 17/18, Huawei, and Android Super Fast Charging'],
      ['Product format','USB-A to Type-C / USB-A to USB-C fast charging data cable'],
      ['Connector','USB-A connector and Type-C connector'],
      ['Power','100W super fast charging'],
      ['Function','Smart power-off / auto-cutoff, device-safe charging, temperature protection and auto top-up'],
      ['Compatibility','17/18, Huawei and Android; iPhone/Android wording also appears in reference product view and requires selected-device validation'],
      ['Charging stage','0-80 fast charge, 80-100 trickle charge, fully charged light off and auto top-up'],
      ['Material','Aerospace-grade aluminum alloy body and rapid heat dissipation wording'],
      ['Use','USB to Type-C universal interface, fast charging and data transfer 2-in-1 wording'],
      ['Logo support','Custom logo supported for OEM / ODM programs'],
      ['Source boundary','100W, auto-cutoff, temperature protection, compatibility, aluminum-alloy and data-transfer claims require selected-model evidence']
    ],
    packagingClaims:[
      ['MOQ','50 pieces'],
      ['Price: 1 m','US$0.70 / piece'],
      ['Price: 2 m','US$0.88 / piece'],
      ['Logo support','Custom logo supported'],
      ['Customization','Confirm logo position, marking method, package artwork, barcode and carton mark by quotation'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'6A 100W USB-A to USB-C Nylon Braided Fast Charging Cable', slug:'/products/usb-cables/6a-100w-usb-a-to-usb-c-braided-cable/', family:'USB Cable', interface:'USB-A to USB-C / Type-C cable for mobile phone, MacBook and tablet accessory programs', power:'6A, 100W and Huawei/Honor super fast charging supported', dataRate:'USB Type-C data cable supported', video:'Not positioned for display output', material:'Nylon woven / braided cable jacket; aluminum-alloy woven data cable wording appears in reference product view', lengths:'0.5 m / 1 m / 2 m / 3 m', bestFor:'Mobile-phone, tablet, MacBook, Huawei/Honor, Xiaomi and private-label USB-A to USB-C charging-cable programs needing low-MOQ logo review', customization:['MOQ 50 pcs','0.5 m: US$0.80 / piece','1 m: US$1.00 / piece','2 m: US$1.35 / piece','3 m: US$1.70 / piece','Custom logo supported','Length and logo details by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'6A 100W USB-A to USB-C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.5 m',value:'US$0.80 / piece'},{label:'1 m',value:'US$1.00 / piece'},{label:'2 m',value:'US$1.35 / piece'},{label:'3 m',value:'US$1.70 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'ac', watts:100},
    images:[
      {src:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/03-clean.webp',alt:'USB-A to USB-C braided cable product image with 6A large-current and Huawei Xiaomi support',label:'Product view'},
      {src:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/04-super-fast-charging.webp',alt:'USB-A to USB-C cable with Huawei super fast charging and 100W feature',label:'100W super fast charging'},
      {src:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/02-huawei-honor-100w.webp',alt:'100W Huawei Honor super fast charging with 20V 5A charger',label:'Huawei Honor charging'},
      {src:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/01-nylon-durability.webp',alt:'Close-up of black nylon woven cable jacket with durability and wear-resistance text',label:'Nylon durability'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/03-clean.webp',alt:'USB-A to USB-C braided cable product view'},
      {title:'Charging',value:'6A / 100W',note:'The reference specifications list 6A, 100W and Huawei/Honor super fast charging',image:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/02-huawei-honor-100w.webp',alt:'Huawei Honor 100W charging product reference image'},
      {title:'Construction',value:'Nylon braid',note:'Supplied images emphasize nylon weaving, wear resistance and durability; material and bend-test claims need source confirmation.',image:'/images/products/6a-100w-usb-a-to-usb-c-braided-cable/01-nylon-durability.webp',alt:'Nylon braided cable durability close-up'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','6A Fast Charging Cable USB Type-C Data Cable 100W 1m 2m 3m USB a to USB C Data Cable for Mobile Phones Macbooks and Tablets'],
      ['Product format','USB-A to USB-C / Type-C fast charging data cable'],
      ['Function','6A, 100W and Huawei/Honor super fast charging'],
      ['Charging condition','Supplied image states 20V/5A charger outputs 100W max high power; verify charger, device and cable combination upon quotation confirmation'],
      ['Connectors','USB-A to USB-C connector format'],
      ['Material','Nylon woven / braided jacket and title'],
      ['Additional material','100W aluminum alloy woven data cable wording appears in reference product view'],
      ['Durability','Wear-resistant, tear-resistant and tough/durable wording'],
      ['Use','Mobile phones, MacBooks and tablets; Huawei/Honor and Xiaomi support'],
      ['Optional length','0.5 m / 1 m / 2 m / 3 m'],
      ['Logo support','Custom logo supported'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.5 m','US$0.80 / piece'],
      ['Price: 1 m','US$1.00 / piece'],
      ['Price: 2 m','US$1.35 / piece'],
      ['Price: 3 m','US$1.70 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Confirmed per project configuration and formal quotation; confirm by project if required'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'100W 5A Straight-to-Elbow USB-C Braided Fast Charging Cable', slug:'/products/usb-cables/100w-pd-straight-elbow-usb-c-cable/', family:'USB Cable', interface:'USB-C to USB-C straight + 90-degree elbow cable for computer, phone and tablet charging programs', power:'PD 100W, 5A and 20V supported', dataRate:'Fast charging cable supported; exact data-transfer rate not provided in reference specification sheet', video:'Not positioned for display output', material:'Nylon braided cable jacket; purple metal-style connector housing', lengths:'0.5 m / 1 m / 2 m / 3 m', bestFor:'Computer-charging, notebook, tablet, mobile phone and private-label USB-C cable programs that need one straight connector and one 90-degree elbow connector', customization:['MOQ 50 pcs','0.5 m: US$1.10 / piece','1 m: US$1.30 / piece','2 m: US$1.65 / piece','3 m: US$2.00 / piece','Custom logo supported'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'Straight elbow 100W cable', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.5 m',value:'US$1.10 / piece'},{label:'1 m',value:'US$1.30 / piece'},{label:'2 m',value:'US$1.65 / piece'},{label:'3 m',value:'US$2.00 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true, shape:'elbow'},
    images:[
      {src:'/images/products/100w-pd-straight-elbow-usb-c-cable/02-clean.webp',alt:'USB-C cable with one straight connector and one 90-degree elbow connector with OEM and logo',label:'Product view'},
      {src:'/images/products/100w-pd-straight-elbow-usb-c-cable/03-100w-5a-feature.webp',alt:'100W PD fast charging cable and 5A current',label:'100W 5A'},
      {src:'/images/products/100w-pd-straight-elbow-usb-c-cable/01-emarker-phone.webp',alt:'USB-C cable connected to a phone with E-Marker smart chip voltage-stability',label:'E-Marker'},
      {src:'/images/products/100w-pd-straight-elbow-usb-c-cable/04-elbow-charging.webp',alt:'Straight elbow USB-C cable product reference image showing 5A high current and PD100W support',label:'Elbow charging'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/100w-pd-straight-elbow-usb-c-cable/02-clean.webp',alt:'Straight and elbow USB-C cable product view'},
      {title:'Charging',value:'100W / 5A / 20V',note:'The request and product reference images list PD 100W, 5A and 20V',image:'/images/products/100w-pd-straight-elbow-usb-c-cable/03-100w-5a-feature.webp',alt:'100W 5A straight elbow USB-C cable product reference image'},
      {title:'Connector format',value:'Straight + elbow',note:'The reference product views show one straight Type-C connector and one 90-degree elbow Type-C connector for computer and phone charging review.',image:'/images/products/100w-pd-straight-elbow-usb-c-cable/04-elbow-charging.webp',alt:'Straight elbow USB-C cable charging image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','High Quality 5A USB C PD 100W Straight Elbow Fast Charging Cable Nylon Braided 20V for Computer Charging'],
      ['Product format','USB-C straight elbow fast charging cable'],
      ['Connector format','One straight USB-C connector and one 90-degree elbow USB-C connector'],
      ['Function','PD 100W, 5A and 20V fast charging wording and product reference images'],
      ['E-Marker','Built-in E-Marker smart chip'],
      ['Material','Nylon braided cable'],
      ['Color','Purple connector housings with black braided cable'],
      ['Use','Computer charging; mobile phone and tablet use'],
      ['Optional length','0.5 m / 1 m / 2 m / 3 m'],
      ['Logo support','Custom logo supported'],
      ['OEM/ODM','OEM/ODM, packaging, logo and color icons; project scope requires quotation confirmation'],
      ['Certification','CE/FCC/RoHS icons']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.5 m','US$1.10 / piece'],
      ['Price: 1 m','US$1.30 / piece'],
      ['Price: 2 m','US$1.65 / piece'],
      ['Price: 3 m','US$2.00 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Packaging icon; confirm artwork, box type, barcode and carton mark by project'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'USB 3.2 Gen2 20Gbps 100W PD USB-C to USB-C Cable', slug:'/products/usb-cables/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/', family:'USB Cable', interface:'Type-C to Type-C / USB-C to USB-C full-feature cable for mobile phone, laptop, hub, storage and screen-projection review', power:'PD 100W, 20V and 5A fast charging', dataRate:'USB3.2 Gen2 and 20Gbps data transmission', video:'8K and screen projection; exact display mode, source, monitor and cable length require test evidence', material:'High-density braided wire and 16-core copper wire wording', lengths:'1 m / 2 m', bestFor:'Wholesale full-feature USB-C to USB-C cable programs needing 100W charging, high-speed data, possible screen projection and low-MOQ customization review', customization:['MOQ 50 pcs','1 m: US$1.70 / piece','2 m: US$2.30 / piece','Customization supported','Custom logo supported','Length, logo and packaging details by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'20Gbps 100W C-to-C', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'1 m',value:'US$1.70 / piece'},{label:'2 m',value:'US$2.30 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:100, pd:true, gbps:20},
    images:[
      {src:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/01-main.webp',alt:'Black braided USB-C to USB-C cable with connector labels showing USB3.2, 20Gbps and 8K',label:'Product view'},
      {src:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/02-full-feature.webp',alt:'100W, 8K and 20Gbps full-feature Type-C to Type-C data cable',label:'Full-feature'},
      {src:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/03-20gbps-transmission.webp',alt:'20Gbps transmission rate for USB-C data cable connected to phone and computer',label:'20Gbps transfer'},
      {src:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/04-braided-wire.webp',alt:'high-density braided wire and 16-core copper wire construction',label:'Braided wire'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and 1 m / 2 m pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/01-main.webp',alt:'USB-C to USB-C 20Gbps braided cable product view'},
      {title:'Full-feature',value:'100W / 8K / 20Gbps',note:'Supplied images list charging, data and screen-projection; confirm actual PD, USB and display behavior against the selected SKU.',image:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/02-full-feature.webp',alt:'100W 8K 20Gbps full-feature cable product reference image'},
      {title:'Construction',value:'16-core copper',note:'The reference product view mentions high-density braided wire and 16-core copper wire; request construction evidence before publishing as a fixed specification.',image:'/images/products/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/04-braided-wire.webp',alt:'High-density braided wire product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','20Gbps PD 100W 20V 5A Fast Charging Type-C to Type C Cable USB3.2 Gen2 USB-C Cable Mobile Phone Available'],
      ['Product format','Type-C to Type-C / USB-C to USB-C full-feature fast charging data cable'],
      ['Function','Fast charging, data transmission and screen projection'],
      ['Power / current / voltage','PD 100W, 20V and 5A; 100W charging power'],
      ['Data','USB3.2 Gen2 and 20Gbps'],
      ['Video','8K and screen projection; display behavior requires source, monitor, mode and cable-length evidence'],
      ['Connectors','Type-C to Type-C / USB-C to USB-C connector format'],
      ['Material','High-density braided wire and 16-core copper wire wording'],
      ['Compatibility','Mobile phone available and Apple 15 series / OTG / headphones / VR hard disk box / HUB'],
      ['Optional length','1 m / 2 m'],
      ['Customization','Customization supported for OEM / ODM programs'],
      ['Logo support','Custom logo supported for OEM / ODM programs'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 1 m','US$1.70 / piece'],
      ['Price: 2 m','US$2.30 / piece'],
      ['Customization','Supported'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Neutral polybag / kraft box or custom OEM retail color box'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'Thunderbolt 5 USB-C Cable — 80Gbps, 240W PD 3.1, 8K 120Hz', slug:'/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/', family:'USB Cable', interface:'USB-C to USB-C braided cable for laptop, monitor and PC programs; Thunderbolt 5 supported and requires selected-SKU compliance evidence', power:'240W, PD3.1, 48V and 5A supported', dataRate:'80Gbps supported', video:'8K 120Hz video transfer supported', material:'Black twisted-pair braided cord with black connector housings', lengths:'0.5 m / 1 m / 1.5 m / 2 m', bestFor:'Wholesale Thunderbolt 5 USB-C cable, laptop, monitor, PC, dock, storage and private-label high-performance cable programs', customization:['MOQ 50 pcs','0.5 m: US$3.10 / piece','1 m: US$3.40 / piece','1.5 m: US$3.85 / piece','2 m: US$5.10 / piece','Customization supported','Logo supported','Length, logo, connector marking, packaging and compliance evidence by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'Thunderbolt 5 240W cable', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.5 m',value:'US$3.10 / piece'},{label:'1 m',value:'US$3.40 / piece'},{label:'2 m',value:'US$5.10 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:240, pd:true, gbps:80},
    images:[
      {src:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/01-main.webp',alt:'Black braided Thunderbolt 5 USB-C cable with 240W 8K 120Hz and 80Gbps connector markings',label:'Product view'},
      {src:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/02-plug-test.webp',alt:'Type-C connector 10000 plug and unplug test',label:'Plug-cycle'},
      {src:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/03-fast-transmission.webp',alt:'Thunderbolt 5 USB-C cable for PD240W, 8K 120Hz and 80Gbps',label:'Full-feature'},
      {src:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/04-charging-transfer.webp',alt:'transmission charging two-in-one for braided USB-C cable',label:'Charging and transfer'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/01-main.webp',alt:'Thunderbolt 5 USB-C braided cable product view'},
      {title:'Performance',value:'80Gbps / 240W',note:'The reference specifications list Thunderbolt 5, 80Gbps, 240W PD3.1 and 48V/5A; request compliance and E-marker evidence for the selected SKU.',image:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/03-fast-transmission.webp',alt:'Thunderbolt 5 80Gbps 240W feature image'},
      {title:'Video',value:'8K 120Hz',note:'8K 120Hz video transfer is treated as a supplied claim until source device, monitor, mode, cable length and validation record are confirmed.',image:'/images/products/thunderbolt-5-usb-c-80gbps-240w-cable/04-charging-transfer.webp',alt:'USB-C charging and transfer product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Thunderbolt 5 USB C Cable 80Gbps 240W PD3.1 48V 5A 8K 120Hz Video Transfer Twisted Pair Braided Cord for Laptop Monitor PC'],
      ['Product format','USB-C to USB-C / Thunderbolt 5 braided cable'],
      ['Protocol','Thunderbolt 5 supported'],
      ['Power','240W, PD3.1, 48V and 5A'],
      ['Data','80Gbps'],
      ['Video','8K 120Hz'],
      ['Construction','Twisted pair braided cord'],
      ['Durability','10,000 plug and unplug tests'],
      ['Connector format','USB-C male to USB-C male'],
      ['Optional length','0.5 m / 1 m / 1.5 m / 2 m'],
      ['Use','Laptop, monitor and PC'],
      ['Customization','Customization supported for OEM / ODM programs'],
      ['Logo support','Logo supported for OEM / ODM programs'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.5 m','US$3.10 / piece'],
      ['Price: 1 m','US$3.40 / piece'],
      ['Price: 1.5 m','US$3.85 / piece'],
      ['Price: 2 m','US$5.10 / piece'],
      ['Customization','Supported'],
      ['Logo support','Logo supported'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'USB 3.2 10Gbps 60W PD USB-A to USB-C Braided Data Cable', slug:'/products/usb-cables/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/', family:'USB Cable', interface:'USB-A to Type-C / USB-C cable for phone, tablet, computer and high-speed accessory programs', power:'PD 60W, 3A safe charging and 56K resistor supported', dataRate:'USB3.2 and 10Gbps high-speed data supported', video:'Not positioned for display output', material:'Nylon braided cable jacket; black molded connector housing', lengths:'0.2 m / 0.5 m / 1 m / 1.5 m / 2 m / 3 m', bestFor:'Wholesale USB-A to Type-C fast charging and high-speed data cable programs for phones, tablets, computers and private-label accessory ranges', customization:['MOQ 50 pcs','0.2 m: US$0.95 / piece','0.5 m: US$1.10 / piece','1 m: US$1.35 / piece','1.5 m: US$1.52 / piece','2 m: US$1.75 / piece','3 m: US$2.39 / piece','Logo and packaging requirements by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'60W USB-A to Type-C 10Gbps', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'0.2 m',value:'US$0.95 / piece'},{label:'1 m',value:'US$1.35 / piece'},{label:'2 m',value:'US$1.75 / piece'},{label:'3 m',value:'US$2.39 / piece'}],
    usbSelection:{pair:'ac', watts:60, gbps:10},
    images:[
      {src:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/01-main.webp',alt:'Black braided USB-A to Type-C fast charging data cable close-up with USB-A and USB-C connectors',label:'Product view'},
      {src:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/03-10gbps-usb32.webp',alt:'USB3.2 to Type-C data cable with 10Gbps high-speed transmission and 60W max',label:'10Gbps data'},
      {src:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/02-60w-fast-charge.webp',alt:'60W safe fast charge for USB-A to Type-C braided cable',label:'60W charging'},
      {src:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/04-56k-resistor.webp',alt:'built-in 56K resistor and stable current protection for Type-C connector',label:'56K resistor'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference MOQ and length-based pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/01-main.webp',alt:'USB-A to Type-C braided cable product view'},
      {title:'Data transfer',value:'10Gbps',note:'The reference specification and image list USB3.2 and 10Gbps transmission; confirm tested speed, connector build and device compatibility by selected sample.',image:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/03-10gbps-usb32.webp',alt:'10Gbps USB3.2 product reference image'},
      {title:'Charging protection',value:'60W / 3A / 56K',note:'Supplied images list 60W max, 3A safe charging and a built-in 56K resistor; confirm protocol behavior and protection design upon quotation confirmation.',image:'/images/products/pd-60w-usb-a-to-type-c-usb3-2-10gbps-cable/04-56k-resistor.webp',alt:'56K resistor protection product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','PD 60W USB a to Type C USB3.2 10Gbps Fast Charging Cable Nylon Braided 0.2m-3m High Speed Data Cord Wholesale'],
      ['Product format','USB-A to Type-C / USB-C fast charging data cable'],
      ['Function','PD 60W fast charging and high-speed data cable wording'],
      ['Data','USB3.2 and 10Gbps high-speed transmission per reference product view'],
      ['Power / current','60W max and 3A safe charging; verify charger, device and cable combination upon quotation confirmation'],
      ['Protection','Built-in 56K resistor wording'],
      ['Connectors','USB-A to Type-C connector format'],
      ['Material','Nylon braided cable jacket'],
      ['Color','Black braided cable and black connector housings'],
      ['Use','Phones, tablets, computers and mainstream Type-C device'],
      ['Optional length','0.2 m / 0.5 m / 1 m / 1.5 m / 2 m / 3 m'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Price: 0.2 m','US$0.95 / piece'],
      ['Price: 0.5 m','US$1.10 / piece'],
      ['Price: 1 m','US$1.35 / piece'],
      ['Price: 1.5 m','US$1.52 / piece'],
      ['Price: 2 m','US$1.75 / piece'],
      ['Price: 3 m','US$2.39 / piece'],
      ['Logo support','Not specified in supplied text'],
      ['Custom packaging','Neutral polybag / kraft box or custom OEM retail color box'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'YBD Transparent 65W Fast Charge Type-C Cable', slug:'/products/usb-cables/transparent-65w-fast-charge-type-c-cable/', family:'USB Cable', interface:'Type-C to Type-C cable for iPhone and USB-C mobile devices', power:'65W and PD 3A fast charging; exact profile requires selected-sample confirmation', dataRate:'Charging cable positioning; data-transfer rate not provided in reference specification sheet', video:'Not positioned for display output', material:'PVC; title mentions TPE and pure copper conductor', lengths:'1 m', bestFor:'iPhone 16, USB-C smartphone, mobile-phone accessory, ecommerce and private-label cable programs that need a transparent braided 65W Type-C cable', customization:['Customization supported','Custom packaging supported','Color and gradient finish by quotation','Exact connector and package artwork locked before sample approval'], proofStatus:'Reference title, key-attribute screenshot, price terms and product images captured', detailReady:true, cardLabel:'Transparent 65W Type-C', cardFacts:[{label:'100-1000 pcs',value:'US$0.60 / piece'},{label:'1000+ pcs',value:'US$0.56 / piece'},{label:'Length',value:'1 m'},{label:'Packaging',value:'Custom supported'}],
    usbSelection:{pair:'cc', watts:65},
    images:[
      {src:'/images/products/transparent-65w-type-c-cable/04-green-product.webp',alt:'Green transparent Type-C to Type-C braided cable product view on white background',label:'Green product view'},
      {src:'/images/products/transparent-65w-type-c-cable/05-pink-product.webp',alt:'Pink transparent Type-C to Type-C braided cable product view on white background',label:'Pink product view'},
      {src:'/images/products/transparent-65w-type-c-cable/02-65w-gradient.webp',alt:'Transparent 65W Type-C fast charging braided cable with gradient ice crystal connector shell',label:'65W gradient cable'},
      {src:'/images/products/transparent-65w-type-c-cable/01-iphone16-fit.webp',alt:'Transparent Type-C cable connector with iPhone 16 USB-C compatibility',label:'iPhone 16 compatibility'},
      {src:'/images/products/transparent-65w-type-c-cable/03-crystal-gradient.webp',alt:'Transparent gradient Type-C cable with ice crystal shell and braided cable options',label:'Crystal gradient options'},
      {src:'/images/products/transparent-65w-type-c-cable/06-durability.webp',alt:'Transparent ice crystal Type-C cable durability comparison image with bend detail',label:'Durability'}
    ],
    featureHighlights:[
      {title:'Fast charging',value:'65W / 3A',note:'Confirm PD profile, current, device compatibility and cable construction before final order.',image:'/images/products/transparent-65w-type-c-cable/02-65w-gradient.webp',alt:'Transparent 65W Type-C cable product reference image'},
      {title:'Transparent shell',value:'Ice crystal style',note:'Gradient color, transparent connector shell and braided jacket are.',image:'/images/products/transparent-65w-type-c-cable/03-crystal-gradient.webp',alt:'Transparent gradient Type-C cable with three color options'},
      {title:'Packaging',value:'Custom supported',note:'Custom packaging is supported by project',image:'/images/products/transparent-65w-type-c-cable/01-iphone16-fit.webp',alt:'Type-C cable connector with mobile-phone compatibility'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Transparent 65W Fast Charge Type-C Cable 1m PD 3A Fast Charging Braid Shielding TPE Pure Copper Conductor for iPhone'],
      ['Product format','Transparent Type-C fast charging cable'],
      ['Connectors','For Iphone; Type-C connector in images'],
      ['Type','Usb Cable; Usb Cable for Iphone; Fast charging cable'],
      ['Use','mobile phone, Camera, Computer and other uses truncated in screenshot'],
      ['Function','3A Fast Charging'],
      ['Power','65W and product images'],
      ['Length','1 m'],
      ['Material','PVC; title mentions TPE'],
      ['Conductor','Pure copper conductor'],
      ['Shielding','Braid'],
      ['Appearance','Transparent ice crystal gradient connector shell and braided jacket'],
      ['Compatibility','iPhone 16 and USB-C smartphone compatibility']
    ],
    packagingClaims:[
      ['Price: 100-1000 pieces','US$0.60 / piece'],
      ['Price: 1000+ pieces','US$0.56 / piece'],
      ['Customization','Customization supported'],
      ['Custom packaging','Packaging customization supported'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval'],
      ['Packaging evidence','Confirm box type, artwork, barcode, label and carton data before order']
    ] },
  { model:'YBD 1m 60W Dual Type-C PD Fast Charging Cable', slug:'/products/usb-cables/factory-direct-60w-dual-type-c-cable/', family:'USB Cable', interface:'Dual Type-C / USB-C to USB-C cable for cell phones', power:'60W PD; added product reference image states 20V 3A input, requiring exact SKU confirmation', dataRate:'USB 3.0, USB 3.1 and USB 3.2 connector supported; data behavior requires model confirmation', video:'Not positioned for display output', material:'TPE jacket, pure copper conductor and braid shielding', lengths:'1 m; image also shows 1 m / 1.5 m / 2 m options', bestFor:'Cell-phone, USB-C mobile-device, ecommerce, wholesale and private-label programs that need a factory-direct braided dual Type-C fast charging cable', customization:['MOQ 100 pcs','100-1000 pcs: US$0.30 / piece','1000+ pcs: US$0.28 / piece','Custom logo on product supported','Customization supported','Packaging by project','Length options by quotation'], proofStatus:'Reference title, parameter screenshot and product images captured', detailReady:true, cardLabel:'60W dual Type-C cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'100-1000 pcs',value:'US$0.30 / piece'},{label:'1000+ pcs',value:'US$0.28 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc', watts:60, pd:true},
    images:[
      {src:'/images/products/factory-direct-60w-dual-type-c-cable/01-product-pack-white.webp',alt:'White dual Type-C fast charging cable coiled in a simple retail holder on a wood surface',label:'Product and pack'},
      {src:'/images/products/factory-direct-60w-dual-type-c-cable/02-dual-type-c-spec.webp',alt:'Dual Type-C cable product reference image showing TPE, 120 strands of copper, OD3.7 and 60W fast charging',label:'Dual Type-C spec'},
      {src:'/images/products/factory-direct-60w-dual-type-c-cable/03-phone-charging.webp',alt:'White Type-C cable connected to a cell phone with low-temperature safe fast charging',label:'Phone charging use'},
      {src:'/images/products/factory-direct-60w-dual-type-c-cable/04-3a-speed.webp',alt:'Dual Type-C cable charging speed image showing 55 percent in 30 minutes with 20V 3A input for 60W fast charging',label:'3A charging speed'}
    ],
    featureHighlights:[
      {title:'Fast charging',value:'60W / 3A',note:'Title lists 60W PD, and the added product reference image states 20V 3A input; confirm exact charging profile before quotation.',image:'/images/products/factory-direct-60w-dual-type-c-cable/04-3a-speed.webp',alt:'Dual Type-C cable charging speed image with 20V 3A input'},
      {title:'Construction',value:'TPE + copper',note:'TPE jacket, pure copper conductor and braid shielding are per the supplied parameter table.',image:'/images/products/factory-direct-60w-dual-type-c-cable/01-product-pack-white.webp',alt:'White dual Type-C cable product and packaging holder'},
      {title:'OEM sourcing',value:'Factory direct',note:'Product logo, customization, packaging, brand and length options should be reviewed by project.',image:'/images/products/factory-direct-60w-dual-type-c-cable/03-phone-charging.webp',alt:'White Type-C cable connected to a cell phone'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Factory Direct 1m 60W Dual Type-C PD Fast Charging Cable with Braid Shielding TPE Jacket Pure Copper Conductor for Cell Phones'],
      ['Product format','Dual Type-C / USB-C to USB-C fast charging cable'],
      ['USB type','Standard'],
      ['Function','3A Fast Charging'],
      ['Power','60W PD and product image'],
      ['Material','TPE'],
      ['Conductor','Pure Copper'],
      ['Shielding','Braid'],
      ['Jacket','TPE'],
      ['Connectors','USB 3.0 Connector, USB 3.2 connector, USB 3.1 connector, Type-C'],
      ['Use','mobile phone'],
      ['Private mold','Yes'],
      ['Brand Name','OEM'],
      ['Model number','NO'],
      ['Type','Fast charging cable, Flat Cable, type-c usb cable'],
      ['Length','1 m; 1 m / 1.5 m / 2 m in image'],
      ['Place of origin','Guangdong, China']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['Price: 100-1000 pcs','US$0.30 / piece'],
      ['Price: 1000+ pcs','US$0.28 / piece'],
      ['Logo support','Custom logo on product supported'],
      ['Customization','Customization supported'],
      ['OEM support','Brand Name as OEM'],
      ['Packaging','Packaging by project; confirm package style, artwork, barcode and carton data'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'1m 5A PD Fast Charging USB-C to USB-C TPE Cable', slug:'/products/usb-cables/1m-5a-pd-type-c-to-type-c-cable/', family:'USB Cable', interface:'Type-C to Type-C cable for Samsung Galaxy, Huawei and camera charging programs', power:'5A PD fast charging', dataRate:'Charging cable positioning; data-transfer rate not provided in reference specification sheet', video:'Not positioned for display output', material:'Material not stated in supplied text; images show black and white molded Type-C cable variants with paper sleeve packaging', lengths:'1 m requested', bestFor:'Wholesale USB-C mobile-device and camera charging-cable programs that need 100-piece MOQ, low unit price, logo marking and custom packaging review', customization:['MOQ 100 pcs','100-1000 pcs: US$0.28 / piece','1000+ pcs: US$0.25 / piece','Custom logo supported','Custom packaging supported','Black and white image variants require quotation confirmation'], proofStatus:'Reference title, price terms and product images captured', detailReady:true, cardLabel:'1m 5A PD Type-C cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'100-1000 pcs',value:'US$0.28 / piece'},{label:'1000+ pcs',value:'US$0.25 / piece'},{label:'Logo',value:'Supported'}],
    usbSelection:{pair:'cc'},
    images:[
      {src:'/images/products/1m-5a-pd-type-c-to-type-c-cable/01-black-packaged-white.webp',alt:'Black Type-C to Type-C charging cables coiled with black paper sleeves in a carton',label:'Black packaged cables'},
      {src:'/images/products/1m-5a-pd-type-c-to-type-c-cable/02-white-bulk-close.webp',alt:'White Type-C to Type-C charging cables packed in bulk with paper sleeves and clear bags',label:'White bulk close-up'},
      {src:'/images/products/1m-5a-pd-type-c-to-type-c-cable/03-white-bulk-wide.webp',alt:'Wide view of white Type-C to Type-C charging cables in clear bags and paper sleeves',label:'White bulk carton'},
      {src:'/images/products/1m-5a-pd-type-c-to-type-c-cable/04-connector-detail.webp',alt:'Close-up of black Type-C to Type-C cable connectors with carton packaging in the background',label:'Connector detail'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference MOQ and price tiers are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/1m-5a-pd-type-c-to-type-c-cable/03-white-bulk-wide.webp',alt:'White Type-C to Type-C cables packed in bulk'},
      {title:'Charging',value:'5A PD',note:'The request lists 5A PD fast charging',image:'/images/products/1m-5a-pd-type-c-to-type-c-cable/04-connector-detail.webp',alt:'Black Type-C connector detail'},
      {title:'OEM packaging',value:'Logo + packaging',note:'Custom logo and custom packaging are supported by project; artwork, sleeve design, bag, barcode and carton mark need approval.',image:'/images/products/1m-5a-pd-type-c-to-type-c-cable/01-black-packaged-white.webp',alt:'Black Type-C cables with paper sleeve packaging'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Fast Charge Type C to Type C Cable 1M 5A PD for Samsung for Galaxy S21 S22 Ultra Note 10 20 for Huawei Cameras'],
      ['Product format','Type-C to Type-C fast charging cable'],
      ['Function','5A PD fast charging'],
      ['Length','1 m requested'],
      ['Compatibility','Samsung Galaxy S21 / S22 Ultra / Note 10 / Note 20, Huawei and cameras'],
      ['Color','Black and white variants'],
      ['Packaging','Paper sleeve, clear bag and carton bulk packaging'],
      ['Connector','USB-C / Type-C male-to-male connector'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Custom packaging supported'],
      ['Material','Not provided in supplied text; confirm jacket, shell and conductor before quotation'],
      ['Place of origin','Confirmed per project configuration and formal quotation']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['Price: 100-1000 pcs','US$0.28 / piece'],
      ['Price: 1000+ pcs','US$0.25 / piece'],
      ['Logo support','Custom logo supported'],
      ['Custom packaging','Custom packaging supported'],
      ['Packaging evidence','Paper sleeve, clear bag and carton packing; confirm final artwork, label and carton data'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'240W 5A Folding Phone-Stand USB-C Braided Fast Charging Cable', slug:'/products/usb-cables/folding-bracket-braided-fast-charging-cable/', family:'USB Cable', interface:'Type-C to Type-C; USB-A to Type-C image variant requires SKU confirmation', power:'Product reference images show 240W and 65W variants; attribute table lists 5A fast charging', dataRate:'Charging + mobile-device use; data rate not stated', video:'Built-in foldable phone stand for watching while charging; not positioned for display output', material:'Nylon / PVC jacket, pure copper conductor and braided shielding', lengths:'1.5 m in packaging artwork; other lengths require quotation confirmation', bestFor:'Retail-ready phone charging cable programs that need a foldable stand feature and optional logo branding', customization:['Stock goods available for non-custom orders from 50 pieces','Custom logo on product supported','Custom production lead time: 7-10 days after confirmation','Custom packaging MOQ: 1,000 pieces'], proofStatus:'User-supplied product images and attribute screenshot captured', detailReady:true, cardLabel:'Foldable stand cable', cardFacts:[{label:'Stock MOQ',value:'50 pcs'},{label:'Custom lead time',value:'7-10 days'},{label:'Packaging MOQ',value:'1,000 pcs'}],
    usbSelection:{pair:'varies', shape:'stand'},
    images:[
      {src:'/images/products/folding-bracket-braided-cable/01-main-white.webp',alt:'Braided fast charging cable with foldable phone stand and retail box packaging',label:'Product and packaging'},
      {src:'/images/products/folding-bracket-braided-cable/02-stand-use.webp',alt:'Phone supported horizontally by the cable foldable bracket while charging',label:'Foldable stand use'},
      {src:'/images/products/folding-bracket-braided-cable/05-240w-variant.webp',alt:'Type-C to Type-C braided cable image showing a 240W foldable bracket variant',label:'240W image variant'},
      {src:'/images/products/folding-bracket-braided-cable/03-usb-a-option.webp',alt:'USB-A to Type-C braided cable image showing a 65W foldable bracket variant',label:'USB-A option image'},
      {src:'/images/products/folding-bracket-braided-cable/04-folding-detail.webp',alt:'Close-up of the folding bracket mechanism on the braided charging cable',label:'Bracket detail'},
      {src:'/images/products/folding-bracket-braided-cable/06-feature.webp',alt:'Supplier feature image showing folding bracket braided data cable with phone compatibility notes',label:'Feature summary'}
    ],
    featureHighlights:[
      {title:'Stock orders',value:'From 50 pcs',note:'Non-custom orders can be handled as stock goods; reconfirm available connector, color and length before order.',image:'/images/products/folding-bracket-braided-cable/01-main-white.webp',alt:'Retail box and braided foldable bracket cable for stock order review'},
      {title:'Customization',value:'Logo supported',note:'Custom logo on the product is supported; artwork position and marking method require sample approval.',image:'/images/products/folding-bracket-braided-cable/04-folding-detail.webp',alt:'Cable bracket detail for logo placement review'},
      {title:'Packaging',value:'1,000 pcs MOQ',note:'Custom packaging starts from 1,000 pieces and custom delivery is as 7-10 days after confirmation.',image:'/images/products/folding-bracket-braided-cable/06-feature.webp',alt:'Supplier feature image for packaging and product review'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Product type','USB cable / fast charging cable with foldable phone stand'],
      ['USB type','type-c to type-c per attribute screenshot'],
      ['Image variants','240W Type-C to Type-C artwork and 65W USB-A to Type-C artwork are both supplied'],
      ['Function','5A Fast Charging per attribute screenshot'],
      ['Material','Nylon'],
      ['Conductor','Pure Copper'],
      ['Shielding','Braid'],
      ['Jacket','Nylon, PVC'],
      ['Connectors','USB 2.0 Connector; For Iphone per screenshot; connector wording requires cleanup by exact SKU'],
      ['Use','for android, mobile phone, IOS'],
      ['Private mold','Yes'],
      ['Brand name','YBD for site display; supplier screenshot brand wording requires internal source alignment'],
      ['Place of origin','China'],
      ['Length','1500MM in package artwork'],
      ['Feature','Foldable phone holder / 90 degree elbow design']
    ],
    packagingClaims:[
      ['Price: 1-500 pieces','US$1.35 / piece'],
      ['Price: 500+ pieces','US$1.30 / piece'],
      ['Stock order MOQ','50 pieces for non-custom stock goods'],
      ['Custom lead time','7-10 days after customization confirmation'],
      ['Custom packaging MOQ','1,000 pieces'],
      ['Logo customization','Logo can be added on the product'],
      ['Selling units','Single item'],
      ['Single package size','8 × 8 × 4 cm'],
      ['Single gross weight','0.1 kg']
    ] },
  { model:'4K 30Hz USB-C Male to HDMI Female Adapter Cable', slug:'/products/hdmi-cables/4k-30hz-usb-c-to-hdmi-adapter/', family:'HDMI Cable', interface:'USB-C male to HDMI female adapter cable for MacBook, HDTV, projector and USB-C display accessory programs', power:'Not positioned as a charging product; adapter chipset and any auxiliary power behavior require selected-SKU confirmation', dataRate:'USB-C to HDMI video conversion', video:'4K 30Hz and 1080P 60Hz supported; source, display, OS, cable and mode require test evidence', material:'Gray aluminum-style adapter housings and black 0.15 m cable', lengths:'0.15 m', bestFor:'Wholesale USB-C to HDMI female adapter programs for MacBook, HDTV, projector, laptop, tablet, mobile phone and custom-logo accessory ranges', customization:['MOQ 100 pcs','Length: 0.15 m','Logo supported','100-499 pcs: US$1.80 / piece','500-999 pcs: US$1.75 / piece','1000+ pcs: US$1.70 / piece','Packaging and artwork details by project'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'USB-C to HDMI adapter', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'Length',value:'0.15 m'},{label:'100-499 pcs',value:'US$1.80 / piece'},{label:'1000+ pcs',value:'US$1.70 / piece'}],
    images:[
      {src:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/01-main.webp',alt:'Gray USB-C to HDMI female adapter cable with black 0.15 meter cable on a white background',label:'Product view'},
      {src:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/02-4k30-feature.webp',alt:'Type-C to HDMI converter with 4K 30Hz',label:'4K 30Hz'},
      {src:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/03-plug-and-play.webp',alt:'USB-C to HDMI adapter connected near a laptop with plug and play wording',label:'Plug and play'},
      {src:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/04-compatibility.webp',alt:'USB-C source devices and HDMI display devices for USB-C to HDMI adapter compatibility',label:'Compatibility'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference MOQ, 0.15 m length and tier pricing are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/01-main.webp',alt:'USB-C to HDMI adapter product view'},
      {title:'Display',value:'4K30 / 1080P60',note:'Resolution and refresh wording is reproduced from reference specification sheet',image:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/02-4k30-feature.webp',alt:'4K 30Hz product reference image'},
      {title:'Compatibility',value:'USB-C source to HDMI display',note:'Supplied images show laptop, tablet, mobile phone, TV, desktop and projector; final compatibility depends on USB-C display output support.',image:'/images/products/4k-30hz-usb-c-to-hdmi-adapter/04-compatibility.webp',alt:'USB-C to HDMI compatibility product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','4K 30HZ USB C to HDMI Adapter 1080P 60HZ Type c Maeto HDMI Female Adapter Cable for Macbook HDTV Projector USB C HDMI'],
      ['Product format','USB-C male to HDMI female adapter cable'],
      ['Length','0.15 m'],
      ['Display','4K 30Hz and 1080P 60Hz and'],
      ['Use','MacBook, HDTV and projector; laptop, tablet, mobile phone, TV, desktop and projector compatibility'],
      ['Plug-and-play','Plug and play wording'],
      ['Direction','USB-C source to HDMI display direction in supplied connection image; reverse HDMI-to-USB-C use is not supported unless separately confirmed'],
      ['Color','Gray aluminum-style housings with black cable'],
      ['Logo support','Custom logo supported for OEM / ODM programs'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['100-499 pcs','US$1.80 / piece'],
      ['500-999 pcs','US$1.75 / piece'],
      ['1000+ pcs','US$1.70 / piece'],
      ['Length','0.15 m'],
      ['Logo support','Custom logo supported'],
      ['Customization','Confirm logo position, marking method, package artwork, barcode and carton mark by quotation'],
      ['Packaging','Neutral polybag / kraft box or custom OEM retail color box with barcode'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'8K 60Hz 48Gbps HDMI 2.1 Braided Video Cable (4K 120Hz)', slug:'/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/', family:'HDMI Cable', interface:'HDMI male-to-male cable for home theater, monitor, computer and projector display programs', power:'Not applicable', dataRate:'HDMI V2.1 / 48Gbps; exact bandwidth behavior requires selected-SKU and test evidence', video:'8K 60Hz, 4K 120Hz, 144Hz, VRR/QFT and 3D visual supported; source, display, cable length and mode require test evidence', material:'Black cable with gold-tone connector collars', lengths:'1 m / 1.5 m / 2 m / 3 m / 5 m', bestFor:'Home theater, monitor, computer, projector, videoconferencing, office projection and private-label HDMI 2.1 cable sourcing programs', customization:['MOQ 200 pcs','Logo supported','1 m: US$0.90 / piece','1.5 m: US$1.00 / piece','2 m: US$1.20 / piece','3 m: US$1.50 / piece','5 m: US$2.00 / piece','Packaging and label requirements by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'8K HDMI 2.1 cable', cardFacts:[{label:'MOQ',value:'200 pcs'},{label:'1 m',value:'US$0.90 / piece'},{label:'2 m',value:'US$1.20 / piece'},{label:'5 m',value:'US$2.00 / piece'}],
    images:[
      {src:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/02-main.webp',alt:'High Quality 8K UHD HDMI V2.1 cable with black jacket and gold-tone HDMI connectors',label:'Product view'},
      {src:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/03-8k-48gbps.webp',alt:'Product reference image listing 8K 60Hz 48Gbps bandwidth 144Hz refresh rate 12bit color depth and 3D visual effect',label:'8K and 48Gbps'},
      {src:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/04-refresh-gaming.webp',alt:'48Gbps high bandwidth and 144Hz high refresh rate gaming',label:'Refresh and gaming'},
      {src:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/01-application-scenarios.webp',alt:'HDMI cable application scenarios for conference HDTV living room projection outdoor screen and videoconferencing',label:'Application scenarios'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 200 pcs',note:'Reference length pricing and logo support are recorded for RFQ preparation; final quotation should confirm active SKU, package and order date.',image:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/02-main.webp',alt:'High Quality 8K UHD HDMI cable product view'},
      {title:'Display',value:'48Gbps / 8K60',note:'Bandwidth, resolution and refresh wording is reproduced from reference specification sheet; sample testing is required before public claim use.',image:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/03-8k-48gbps.webp',alt:'8K 48Gbps HDMI 2.1 product reference image'},
      {title:'Application',value:'Home theater / monitor / projector',note:'Supplied images show conference, HDTV, living room, projection, outdoor screen and videoconferencing scenarios; confirm source device and display mode in the RFQ.',image:'/images/products/high-quality-8k-uhd-hdmi-2-1-cable/01-application-scenarios.webp',alt:'HDMI application scenario product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','High Quality 8K UHD HDMI V2.1 8K 60Hz 48Gbps hdmi Cable 4K 120Hz Cable for Home Theater Monitor Computer Projector'],
      ['Product format','HDMI male-to-male cable'],
      ['Protocol / bandwidth','HDMI V2.1 and 48Gbps'],
      ['Resolution / refresh','8K 60Hz and 4K 120Hz'],
      ['3D visual','3D visual effect'],
      ['Use','Home theater, monitor, computer and projector; conference, HDTV, living room, projection, outdoor screen and videoconferencing scenarios'],
      ['Length options','1 m, 1.5 m, 2 m, 3 m and 5 m'],
      ['Color','Black cable with gold-tone connector collars'],
      ['Logo support','Custom logo supported for OEM / ODM programs'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','200 pcs'],
      ['1 m price','US$0.90 / piece'],
      ['1.5 m price','US$1.00 / piece'],
      ['2 m price','US$1.20 / piece'],
      ['3 m price','US$1.50 / piece'],
      ['5 m price','US$2.00 / piece'],
      ['Logo support','Custom logo supported'],
      ['Customization','Custom logo, color finish, retail packaging, barcode & carton mark supported'],
      ['Packaging','Neutral polybag / kraft box or custom OEM retail color box with barcode'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'Ultra-Clear 8K 60Hz HDMI 2.1 Cable (48Gbps, 4K 240Hz)', slug:'/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/', family:'HDMI Cable', interface:'HDMI male-to-male cable format for HDTV, projector, monitor and 3D visual display programs', power:'Not applicable', dataRate:'HDMI 2.1 / 48Gbps; exact bandwidth behavior requires selected-SKU and test evidence', video:'8K 60Hz, 4K 240Hz, 4K 120Hz and 3D visual supported; source, display, cable length and mode require test evidence', material:'Black cable with gray metal-look connector housings', lengths:'1 m / 1.5 m / 2 m / 3 m / 5 m', bestFor:'HDTV, projector, monitor, gaming, 3D visual and private-label HDMI 2.1 cable sourcing programs', customization:['MOQ 100 pcs','1 m: US$0.90 / piece','1.5 m: US$1.15 / piece','2 m: US$1.35 / piece','3 m: US$1.70 / piece','5 m: US$2.30 / piece','Logo, length, packaging and label requirements by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'8K HDMI 2.1 cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'1 m',value:'US$0.90 / piece'},{label:'2 m',value:'US$1.35 / piece'},{label:'5 m',value:'US$2.30 / piece'}],
    images:[
      {src:'/images/products/ultra-clear-8k-hdmi-2-1-cable/01-main.webp',alt:'Ultra Clear 8K HDMI cable with gray connector housings and black cable',label:'Product view'},
      {src:'/images/products/ultra-clear-8k-hdmi-2-1-cable/02-3d-vision.webp',alt:'HDMI cable 3D vision display use',label:'3D vision'},
      {src:'/images/products/ultra-clear-8k-hdmi-2-1-cable/03-large-screen.webp',alt:'HDMI cable connected from laptop to a large TV screen',label:'Large screen use'},
      {src:'/images/products/ultra-clear-8k-hdmi-2-1-cable/04-resolution-refresh.webp',alt:'Product reference image listing HDMI 2.1 48Gbps 8K 60Hz and 4K 120Hz',label:'Resolution and refresh'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference length pricing is recorded for RFQ preparation; final quotation should confirm active SKU, package and order date.',image:'/images/products/ultra-clear-8k-hdmi-2-1-cable/01-main.webp',alt:'Ultra Clear 8K HDMI cable product view'},
      {title:'Display',value:'48Gbps / 8K60',note:'Bandwidth, resolution and refresh wording is reproduced from reference specification sheet; sample testing is required before public claim use.',image:'/images/products/ultra-clear-8k-hdmi-2-1-cable/04-resolution-refresh.webp',alt:'HDMI 2.1 resolution and refresh product reference image'},
      {title:'Application',value:'HDTV / projector / monitor',note:'Supplied images show large-screen and 3D visual use cases; confirm source device, display mode and cable length in the RFQ.',image:'/images/products/ultra-clear-8k-hdmi-2-1-cable/03-large-screen.webp',alt:'HDMI cable connected to a large screen'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Ultra Clear 8K hdmi Cable 48Gbps 4K 240Hz 8K 60Hz Audio Video Transfer V2.1 hdmi Cable for HDTV Projector Monitor 3D Visual'],
      ['Product format','HDMI male-to-male cable in supplied main image'],
      ['Protocol / bandwidth','HDMI 2.1 and 48Gbps'],
      ['Resolution / refresh','8K 60Hz, 4K 240Hz and 4K 120Hz supported'],
      ['3D visual','3D stereoscopic imaging support'],
      ['Use','HDTV, projector and monitor; large-screen connection'],
      ['Length options','1 m, 1.5 m, 2 m, 3 m and 5 m'],
      ['Color','Black cable with gray metal-look connector housings'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['1 m price','US$0.90 / piece'],
      ['1.5 m price','US$1.15 / piece'],
      ['2 m price','US$1.35 / piece'],
      ['3 m price','US$1.70 / piece'],
      ['5 m price','US$2.30 / piece'],
      ['Customization','Not specified in the supplied request'],
      ['Packaging','Neutral polybag / kraft box or custom OEM retail color box with barcode'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'4K 60Hz High-Speed HDMI 2.0 Video Cable (3D Ready)', slug:'/products/hdmi-cables/4k-hdmi-v2-0-cable/', family:'HDMI Cable', interface:'HDMI male-to-male cable for laptop, projector, monitor, PC host, set-top box and game console sourcing programs', power:'Not positioned as a charging product', dataRate:'High Speed HDMI and HDMI V2.0 supported; exact bandwidth and compliance require selected-SKU test evidence', video:'4K, 4K x 2K, 3840 x 2160 and 3D support are', material:'Blue metal-style connector shell and black cable jacket', lengths:'1 m / 1.5 m / 2 m / 3 m / 5 m / 10 m / 15 m / 20 m / 25 m / 30 m', bestFor:'Wholesale HDMI V2.0 cable programs for laptops, projectors, monitors, PC hosts, set-top boxes and display accessory ranges', customization:['MOQ 100 pcs','1 m: US$0.60 / piece','1.5 m: US$0.70 / piece','2 m: US$0.80 / piece','3 m: US$1.00 / piece','5 m: US$1.20 / piece','10 m: US$2.30 / piece','15 m: US$3.50 / piece','20 m: US$4.50 / piece','25 m: US$5.60 / piece','30 m: US$6.80 / piece'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'4K HDMI V2.0 cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'1 m',value:'US$0.60 / piece'},{label:'5 m',value:'US$1.20 / piece'},{label:'30 m',value:'US$6.80 / piece'}],
    images:[
      {src:'/images/products/4k-hdmi-v2-0-cable/01-main.webp',alt:'Blue HDMI V2.0 4K cable with two male HDMI connectors',label:'Product view'},
      {src:'/images/products/4k-hdmi-v2-0-cable/02-device-compatibility.webp',alt:'HDMI interface device compatibility for PC laptop set-top box game console TV monitor and projector',label:'Device compatibility'},
      {src:'/images/products/4k-hdmi-v2-0-cable/03-projector-use.webp',alt:'HDMI cable linked from notebook to projector',label:'Projector use'},
      {src:'/images/products/4k-hdmi-v2-0-cable/04-4k-picture-quality.webp',alt:'4K picture quality for HDMI V2.0 cable',label:'4K picture'},
      {src:'/images/products/4k-hdmi-v2-0-cable/05-audio-video-sync.webp',alt:'audio and video synchronous transmission for HDMI cable',label:'Audio video'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference MOQ and length-based price tiers are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/4k-hdmi-v2-0-cable/01-main.webp',alt:'Blue HDMI V2.0 4K cable product view'},
      {title:'Display',value:'4K / 3D',note:'4K, 4K x 2K, 3840 x 2160 and 3D wording are reproduced from reference specification sheet; exact mode support depends on source, display and cable length.',image:'/images/products/4k-hdmi-v2-0-cable/04-4k-picture-quality.webp',alt:'4K picture quality product reference image'},
      {title:'Application',value:'Laptop / projector / monitor',note:'Supplied images show PC, laptop, projector, TV and monitor scenarios; confirm the final source-device and display target before quotation.',image:'/images/products/4k-hdmi-v2-0-cable/03-projector-use.webp',alt:'Notebook connected to projector through HDMI cable'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','4k HDMI V2.0 Cable High Speed HDMI Cable Support 3D 4K High Quality Cable for Laptop Projector Monitor'],
      ['Product format','HDMI male-to-male cable'],
      ['Version','HDMI V2.0 / 2.0V wording'],
      ['Video','4K, 4K x 2K, 3840 x 2160 and 3D support'],
      ['Audio/video','synchronous audio and video transmission'],
      ['Use','Laptop, projector and monitor; PC host, set-top box, game console, LCD TV and projector'],
      ['Color','Blue connector shells and black cable jacket'],
      ['Length options','1 m, 1.5 m, 2 m, 3 m, 5 m, 10 m, 15 m, 20 m, 25 m and 30 m'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['1 m','US$0.60 / piece'],
      ['1.5 m','US$0.70 / piece'],
      ['2 m','US$0.80 / piece'],
      ['3 m','US$1.00 / piece'],
      ['5 m','US$1.20 / piece'],
      ['10 m','US$2.30 / piece'],
      ['15 m','US$3.50 / piece'],
      ['20 m','US$4.50 / piece'],
      ['25 m','US$5.60 / piece'],
      ['30 m','US$6.80 / piece'],
      ['Customization','Not specified in the supplied request'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'8K 60Hz USB-C to DisplayPort 1.4 Cable (4K 144Hz, Aluminum)', slug:'/products/displayport-cables/usb-c-to-dp-8k-60hz-cable/', family:'DisplayPort', interface:'USB-C male to DisplayPort male cable for monitor and laptop display programs', power:'Not positioned as a charging product', dataRate:'USB-C to DP screen-projection cable', video:'8K 60Hz, 4K 144Hz and 2K 165Hz are; source laptop, monitor, OS, GPU and cable length must be confirmed by sample evidence', material:'Aluminum-alloy shell; braided cable', lengths:'Length not provided in reference specification sheet', bestFor:'OEM/ODM USB-C to DP cable sourcing programs for laptop-to-monitor screen projection, mirror mode and extend mode display setups', customization:['MOQ 100 pcs','100-500 pcs: US$2.48 / piece','500-1000 pcs: US$2.43 / piece','1000+ pcs: US$2.20 / piece','OEM/ODM; logo, packaging, length and artwork by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'USB-C to DP 8K cable', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'100-500 pcs',value:'US$2.48 / piece'},{label:'500-1000 pcs',value:'US$2.43 / piece'},{label:'1000+ pcs',value:'US$2.20 / piece'}],
    images:[
      {src:'/images/products/usb-c-to-dp-8k-60hz-cable/01-main-clean.webp',alt:'USB-C to DisplayPort cable with braided cable and 8K 60Hz 4K 144Hz display',label:'Product view'},
      {src:'/images/products/usb-c-to-dp-8k-60hz-cable/02-connector-closeup.webp',alt:'Close-up of USB-C to DisplayPort cable connector shells with 8K UltraHD',label:'Connector close-up'},
      {src:'/images/products/usb-c-to-dp-8k-60hz-cable/03-display-use.webp',alt:'USB-C to DisplayPort cable connected from laptop to monitor with 8K 60Hz display',label:'Display use'},
      {src:'/images/products/usb-c-to-dp-8k-60hz-cable/04-mirror-extend-mode.webp',alt:'mirror mode and extend mode for USB-C to DP cable',label:'Mirror and extend mode'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'Reference MOQ and tier prices are for RFQ preparation and should be reconfirmed before order.',image:'/images/products/usb-c-to-dp-8k-60hz-cable/01-main-clean.webp',alt:'USB-C to DP 8K cable product view'},
      {title:'Display',value:'8K60 / 4K144',note:'Resolution and refresh wording is reproduced from reference specification sheet; confirm source laptop, monitor, OS, GPU and length upon quotation confirmation.',image:'/images/products/usb-c-to-dp-8k-60hz-cable/03-display-use.webp',alt:'USB-C to DP cable display use image'},
      {title:'Work modes',value:'Mirror / extend',note:'Supplied image shows mirror and extend mode use cases; final behavior depends on host USB-C DP Alt Mode and display configuration.',image:'/images/products/usb-c-to-dp-8k-60hz-cable/04-mirror-extend-mode.webp',alt:'Mirror and extend mode product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','OEM/ODM UHD 8K 60Hz 4K 144Hz Type-C USB-C to DP Cable Male to Male Cable with Aluminum Alloy Shell for Monitor Laptop'],
      ['Product format','USB-C male to DisplayPort male cable'],
      ['Display','8K 60Hz, 4K 144Hz and 2K 165Hz /'],
      ['Use','Monitor and laptop; reference product views show laptop-to-monitor screen projection'],
      ['Mode','Mirror mode and extend mode'],
      ['Material','Aluminum alloy shell; braided cable'],
      ['Customization','OEM/ODM; final logo, package, label and length scope require quotation'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','100 pcs'],
      ['100-500 pcs','US$2.48 / piece'],
      ['500-1000 pcs','US$2.43 / piece'],
      ['1000+ pcs','US$2.20 / piece'],
      ['Customization','OEM/ODM'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'Ultra-Clear 8K 60Hz DisplayPort 1.4 Cable (4K 240Hz)', slug:'/products/displayport-cables/ultra-clear-8k-dp-1-4-cable/', family:'DisplayPort', interface:'DisplayPort male-to-male cable for HDTV, projector, monitor, 3D visual and gaming display programs', power:'Not applicable', dataRate:'DP 1.4', video:'8K 60Hz, 4K 240Hz, HDR and 3D visual supported; source, display, GPU, cable length and mode require test evidence', material:'Black cable with gray metal-look connector housings', lengths:'1 m / 1.5 m / 2 m / 3 m / 5 m', bestFor:'HDTV, projector, monitor, game display, 3D visual and private-label DP 1.4 cable sourcing programs', customization:['MOQ 200 pcs','1 m: US$0.95 / piece','1.5 m: US$1.20 / piece','2 m: US$1.38 / piece','3 m: US$1.70 / piece','5 m: US$2.20 / piece','Logo, length, packaging and label requirements by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'8K DP 1.4 cable', cardFacts:[{label:'MOQ',value:'200 pcs'},{label:'1 m',value:'US$0.95 / piece'},{label:'2 m',value:'US$1.38 / piece'},{label:'5 m',value:'US$2.20 / piece'}],
    images:[
      {src:'/images/products/ultra-clear-8k-dp-1-4-cable/02-main.webp',alt:'Ultra Clear 8K DP 1.4 cable with gray connector housings and gold DisplayPort connectors',label:'Product view'},
      {src:'/images/products/ultra-clear-8k-dp-1-4-cable/03-8k-4k.webp',alt:'Product reference image listing DP 1.4 8K 60Hz and 4K 240Hz display',label:'8K and 4K'},
      {src:'/images/products/ultra-clear-8k-dp-1-4-cable/01-hdr.webp',alt:'HDR high dynamic picture comparison',label:'HDR'},
      {src:'/images/products/ultra-clear-8k-dp-1-4-cable/04-3d-visual.webp',alt:'DP cable 3D visual effects immersive experience',label:'3D visual'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 200 pcs',note:'Reference length pricing is recorded for RFQ preparation; final quotation should confirm active SKU, package and order date.',image:'/images/products/ultra-clear-8k-dp-1-4-cable/02-main.webp',alt:'Ultra Clear 8K DP 1.4 cable product view'},
      {title:'Display',value:'8K60 / 4K240',note:'Resolution, refresh and DP 1.4 wording is reproduced from reference specification sheet; sample testing is required before public claim use.',image:'/images/products/ultra-clear-8k-dp-1-4-cable/03-8k-4k.webp',alt:'DP 1.4 8K 60Hz and 4K 240Hz product reference image'},
      {title:'Visual modes',value:'HDR / 3D',note:'HDR and 3D visual effects are supplied-image; source, display and content compatibility must be confirmed.',image:'/images/products/ultra-clear-8k-dp-1-4-cable/04-3d-visual.webp',alt:'3D visual effects product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Ultra Clear 8K DP Cable 8K 60Hz 4K 240Hz Audio Video Transfer V1.4 DP Cable for HDTV Projector Monitor 3D Visual Game'],
      ['Product format','DisplayPort male-to-male cable'],
      ['Protocol','DP 1.4 / V1.4'],
      ['Resolution / refresh','8K 60Hz and 4K 240Hz and'],
      ['HDR','HDR high dynamic picture'],
      ['3D visual','3D stereoscopic imaging / immersive experience'],
      ['Use','HDTV, projector, monitor, 3D visual and game'],
      ['Length options','1 m, 1.5 m, 2 m, 3 m and 5 m'],
      ['Color','Black cable with gray metal-look connector housings'],
      ['Certification','CE / FCC / RoHS compliance documentation available by destination market']
    ],
    packagingClaims:[
      ['MOQ','200 pcs'],
      ['1 m price','US$0.95 / piece'],
      ['1.5 m price','US$1.20 / piece'],
      ['2 m price','US$1.38 / piece'],
      ['3 m price','US$1.70 / piece'],
      ['5 m price','US$2.20 / piece'],
      ['Customization','Not specified in the supplied request'],
      ['Packaging','Neutral polybag / kraft box or custom OEM retail color box with barcode'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'16K 60Hz Bidirectional DisplayPort 2.1 to USB-C Braided Cable', slug:'/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/', family:'DisplayPort', interface:'USB-C male to DisplayPort male bidirectional cable for laptop, phone and monitor display programs', power:'Not positioned as a charging product', dataRate:'DP 2.1', video:'16K 60Hz and 8K 120Hz; source, display, GPU, OS, cable length and mode require test evidence', material:'Braided nylon cable and aluminum-alloy shell', lengths:'2 m', bestFor:'Laptop, phone and monitor sourcing programs that need USB-C to DisplayPort / DisplayPort to USB-C bidirectional display cable options', customization:['MOQ 50 pcs','2 m length','1-1000 pcs: US$4.30 / piece','1000+ pcs: US$4.00 / piece','Logo and packaging scope by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'USB-C to DP 16K', cardFacts:[{label:'MOQ',value:'50 pcs'},{label:'Length',value:'2 m'},{label:'1-1000 pcs',value:'US$4.30 / piece'},{label:'1000+ pcs',value:'US$4.00 / piece'}],
    images:[
      {src:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/01-main-clean.webp',alt:'DP 2.1 to Type-C bidirectional braided cable with 16K Ultra HD',label:'Product view'},
      {src:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/02-bidirectional.webp',alt:'Type-C to DP and DP to Type-C bidirectional transmission',label:'Bidirectional'},
      {src:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/03-craftsmanship.webp',alt:'DisplayPort connector craftsmanship and braided cable material',label:'Construction'},
      {src:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/04-packaging.webp',alt:'Retail packaging mockup for Type-C DisplayPort bidirectional conversion cable with logo area',label:'Packaging'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 50 pcs',note:'Reference 2 m length and tier prices are recorded for RFQ preparation; final quotation should confirm package and active SKU.',image:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/04-packaging.webp',alt:'Retail packaging mockup for Type-C DisplayPort bidirectional cable'},
      {title:'Display',value:'16K60 / 8K120',note:'Resolution and refresh wording is reproduced from reference specification sheet; sample testing is required before public claim use.',image:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/01-main-clean.webp',alt:'DP 2.1 to Type-C cable with 16K'},
      {title:'Direction',value:'Two-way',note:'Supplied image says Type-C to DP and DP to Type-C bidirectional transmission; compatibility depends on host ports, display ports and supported modes.',image:'/images/products/dp21-type-c-to-dp-16k-bidirectional-cable/02-bidirectional.webp',alt:'Bidirectional transmission product reference image'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','DP 2.1 to Type C Cable 16K 60Hz 8K 120Hz Bidirectional USB C to DP Video Cable Braided Nylon Cable for Laptop Phone Monitor'],
      ['Product format','USB-C male to DisplayPort male cable'],
      ['Direction','Type-C to DP and DP to Type-C bidirectional transmission'],
      ['Protocol','DP 2.1'],
      ['Resolution / refresh','Up to 16K@60Hz / 8K@120Hz (backward compatible with 8K@60Hz, 4K & 2K)'],
      ['Use','Laptop, phone and monitor'],
      ['Length option','2 m'],
      ['Material','Braided nylon cable; aluminum-alloy shell and selected gold-plated plug'],
      ['Packaging','Retail box mockup with YOUR LOGO area'],
      ['Certification','CE, RoHS, UKCA, FCC-style and recycle marks appear on packaging image']
    ],
    packagingClaims:[
      ['MOQ','50 pcs'],
      ['Length','2 m'],
      ['1-1000 pcs','US$4.30 / piece'],
      ['1000+ pcs','US$4.00 / piece'],
      ['Customization','Logo and packaging appear supported by supplied packaging mockup'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'DP 2.1 16K 80Gbps DisplayPort Cable', slug:'/products/displayport-cables/displayport-2-1-cable/', family:'DisplayPort', interface:'DisplayPort to DisplayPort, male to male', power:'Not applicable', dataRate:'Supplier lists DP 2.1 / 80 Gbps', video:'Supplier lists 2K / 4K / 8K / 16K and HDR', material:'Bare-copper conductor, gold-plated contact description, foil / combination shielding and nylon jacket', lengths:'1 m / 2 m / 3 m', bestFor:'Monitor, workstation, projector, home-theater and professional display sourcing programs', customization:['Black color','1 m / 2 m / 3 m','Polybag packing','Logo, construction and packaging require quotation'], proofStatus:'Factory reference captured; DP version, bandwidth, resolution, refresh, HDR, durability and compliance claims require model-level evidence', detailReady:true, cardLabel:'DP to DP', cardFacts:[{label:'Bandwidth',value:'80 Gbps'},{label:'Display',value:'Up to 16K'},{label:'Length',value:'1 m / 2 m / 3 m'}],
    images:[
      {src:'/images/products/dp21-16k-80gbps/01-main.webp',alt:'Black braided DisplayPort to DisplayPort cable with male connectors',label:'Product view'},
      {src:'/images/products/dp21-16k-80gbps/02-feature.webp',alt:'the DisplayPort connector and display modes',label:'Listed display modes'},
      {src:'/images/products/dp21-16k-80gbps/03-detail.webp',alt:'Product reference image illustrating braided cable and connector durability claims',label:'Construction detail'},
      {src:'/images/products/dp21-16k-80gbps/04-cable.webp',alt:'Supplier connection diagram for standard DisplayPort interfaces',label:'Connection format'}
    ],
    featureHighlights:[
      {title:'Display modes',value:'Up to 16K',note:'Resolution and refresh combinations require exact timing and test evidence.',image:'/images/products/dp21-16k-80gbps/02-feature.webp',alt:'DisplayPort display modes'},
      {title:'Construction',value:'Braided cable',note:'Nylon jacket, copper conductor and shielding descriptions require sample confirmation.',image:'/images/products/dp21-16k-80gbps/03-detail.webp',alt:'Supplier construction image for the braided DisplayPort cable'},
      {title:'Connection',value:'DP to DP',note:'Confirm source, display, direction, length and target mode in the RFQ.',image:'/images/products/dp21-16k-80gbps/04-cable.webp',alt:'Supplier DisplayPort connection diagram'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','High Quality DP 2.1 Cable 16K 80Gbps DP to DP Male-to-Male HDR Video Audio Cable'],
      ['Model number','Not stated in the supplied listing fields'],
      ['Brand name','YBD Global'],
      ['Connector type','DP to DP'],
      ['Gender','Male to male'],
      ['Type','DP Cable; Audio Cables; Video Data Transmission'],
      ['Listed protocol / bandwidth','DP 2.1 / 80 Gbps — test confirmed by selected SKU'],
      ['Resolution','2K; 4K; 8K; 16K — timing and test conditions pending'],
      ['Additional display claims','HDR, video and audio — feature confirmed by selected SKU'],
      ['Conductor','Bare Copper; listing also says Gold Plated'],
      ['Shielding','Foil; Combination'],
      ['Jacket','Nylon'],
      ['Color','Black'],
      ['Length options','1 m (3.28 ft); 2 m (6.56 ft); 3 m (9.84 ft)'],
      ['Application','Computer; HDTV; Headphone; Home Theater; Laptop; Monitor; Multimedia; Projector; TV'],
      ['Packing','Polybag'],
      ['Place of origin','Guangdong, China'],
      ['Certificate listings','FCC; RoHS; CE — model scope and available upon RFQ'],
      ['Durability description','Supplier description mentions 20,000+ bending tests — report pending'],
      ['Source inconsistency','One product reference image states 40 Gbps while the listing title states 80 Gbps; verification required']
    ],
    packagingClaims:[
      ['Listing price / MOQ snapshot','US$1.79–2.50; minimum order 100 pieces — reconfirm by quotation'],
      ['Selling units','Single item'],
      ['Single volume','Listing shows 0 cm³ — unusable placeholder; confirm actual carton data'],
      ['Single gross weight','Listing shows 0.0 kg — unusable placeholder; confirm actual weight'],
      ['Lead time: 1–100 pieces','7 days — current quotation confirmation required'],
      ['Lead time: 101–500 pieces','14 days — current quotation confirmation required'],
      ['Lead time: over 500 pieces','To be negotiated']
    ] },
  { model:'Dual-Head 8-in-1 Aluminium USB-C Hub', slug:'/products/hubs-docking/dual-head-8-in-1-aluminium-hub/', family:'Hub & Dock', interface:'Dual-head USB-C + USB-A host connector with 8 downstream ports (USB 3.0, 3× USB 2.0, SD, TF, 3.5mm Audio, USB-C Data)', power:'Bus-powered 5V operation via host USB-C or USB-A port', dataRate:'USB 3.0 up to 5 Gbps · USB 2.0 up to 480 Mbps · SD/TF dual card slots', video:'Data & peripheral expansion hub (non-HDMI compact model)', material:'CNC Anodized Aluminum Alloy unibody for rapid heat dissipation', lengths:'138 × 28 × 10 mm · Integrated 13.5 cm host cable', bestFor:'Direct-factory 8-in-1 aluminum hub with universal USB-C & USB-A dual host plug — ideal for laptop/tablet accessory brands, Amazon FBA sellers, and regional distributors.', customization:['Laser-engraved logo','Custom color box / kraft packaging','Space gray / silver finish','FBA barcode & master carton labeling'], proofStatus:'Factory production specification; sample evaluation and destination compliance pack provided with formal quotation.', detailReady:true, cardLabel:'8-in-1 Dual-Head Hub', cardFacts:[{label:'FOB Reference',value:'US$1.90 / pc'},{label:'MOQ',value:'100 pcs'},{label:'Ports',value:'8-in-1 Dual-Head'},{label:'Housing',value:'Anodized Aluminum'}],
    images:[
      {src:'/images/products/dual-head-8-in-1-aluminium-hub/01-main-clean.webp',alt:'Dual-head 8-in-1 anodized aluminum USB-C and USB-A hub on pure white studio background',label:'Main product view'},
      {src:'/images/products/dual-head-8-in-1-aluminium-hub/02-sd-tf-card.webp',alt:'Dual-head 8-in-1 aluminum USB-C hub connected to a laptop with SD and TF card reading',label:'SD & TF card reader'},
      {src:'/images/products/dual-head-8-in-1-aluminium-hub/03-tablet-connection.webp',alt:'Dual-head 8-in-1 aluminum USB-C hub connected to a tablet with USB flash drives and peripherals',label:'Tablet & laptop use'},
      {src:'/images/products/dual-head-8-in-1-aluminium-hub/04-dimensions.webp',alt:'Dual-head 8-in-1 aluminum USB-C hub port layout and 138x28x10mm dimension diagram',label:'Dimensions & port map'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; final datasheet, golden sample and formal FOB quotation issued per project.',
    supplierClaims:[
      ['Host Connector','2-in-1 Dual-Head USB-C Male + Attached USB-A Adapter (universal laptop & desktop fit)'],
      ['Port Matrix (8-in-1)','1× USB 3.0 (5 Gbps) · 3× USB 2.0 (480 Mbps) · 1× SD Slot · 1× TF Slot · 1× 3.5mm Audio · 1× USB-C Data'],
      ['Housing Material','Anodized Aluminum Alloy unibody with anti-fingerprint matte finish & fast heat dissipation'],
      ['Dimensions & Cable','138 × 28 × 10 mm · 13.5 cm integrated strain-relief cable'],
      ['Operating Systems','Plug-and-play on Windows, macOS, Linux, ChromeOS, Android & iPadOS (no driver required)'],
      ['Quality Inspection','100% port continuity, data-transfer speed, and aging tested prior to packing']
    ],
    packagingClaims:[
      ['Reference Unit Price','US$1.90 / piece (FOB Dongguan, tiered volume discounts available)'],
      ['Minimum Order (MOQ)','100 pcs (neutral / custom laser logo from 100 pcs; custom color box from 500 pcs)'],
      ['Sample Lead Time','3–5 business days via DHL / FedEx / UPS'],
      ['Mass Production Lead Time','12–18 business days after sample & artwork sign-off'],
      ['Packaging Options','Neutral polybag / kraft box or custom retail color box with hang tab & EAN barcode']
    ] },
  { model:'YBD 8-in-1 USB-C Hub', slug:'/products/hubs-docking/justlink-8-in-1-usb-c-hub/', family:'Hub & Dock', interface:'USB-C host hub with RJ45, SD/TF, USB2.0, USB3.0, HDMI, Type-C and PD', power:'100W input and 68W output', dataRate:'USB 3.0 and USB2.0 ports', video:'HDMI and 4K HDMI 1.4', material:'Aluminium alloy housing', lengths:'15.5 cm / 6 in length and 3 cm / 1.18 in width; thickness around 1 cm / 0.39 in requires confirmation', bestFor:'Laptop accessory, computer-adapter, ecommerce reseller and private-label hub programs that need logo support and low sample MOQ', customization:['Logo supported','Packaging by project','Color and finish by quotation','Exact port matrix locked before sample approval'], proofStatus:'Reference factory reference sheet URL, product images and buyer-specified commercial terms captured', detailReady:true, cardLabel:'8-in-1 USB-C hub', cardFacts:[{label:'10-100 pcs',value:'US$3.10 / piece'},{label:'100-500 pcs',value:'US$2.95 / piece'},{label:'MOQ',value:'10 pcs'},{label:'Logo',value:'Supported'}],
    images:[
      {src:'/images/products/ybd-8-in-1-usb-c-hub/01-main-fit.webp',alt:'YBD 8-in-1 USB-C hub showing RJ45, SD and TF card slots, USB2.0, USB3.0, HDMI, Type-C and PD port labels',label:'Port layout'},
      {src:'/images/products/ybd-8-in-1-usb-c-hub/02-pd-data.webp',alt:'YBD 8-in-1 USB-C hub connected to laptop, phone and charger with PD charging and data transfer',label:'PD charging and data'},
      {src:'/images/products/ybd-8-in-1-usb-c-hub/03-rj45.webp',alt:'YBD 8-in-1 USB-C hub connected to laptop with RJ45 Ethernet cable and card reader accessories',label:'RJ45 Ethernet'},
      {src:'/images/products/ybd-8-in-1-usb-c-hub/04-aluminium-alloy.webp',alt:'YBD 8-in-1 USB-C hub aluminium alloy body with heat dissipation and portable size',label:'Aluminium alloy body'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','YBD 8 in 1 USB C for site display'],
      ['Product format','8-in-1 USB-C hub / computer adapter'],
      ['Brand','YBD for site display'],
      ['Host interface','Type-C / USB-C host connection'],
      ['Data','USB 3.0'],
      ['Power delivery','PD charging'],
      ['Housing','Smart aluminium metal wording appears'],
      ['Visible port map','RJ45, SD/TF, USB2.0, USB3.0, HDMI, Type-C and PD are in the supplied product images'],
      ['Video output','HDMI and 4K HDMI 1.4; display capability requires exact source, display, resolution and refresh evidence'],
      ['Dimensions','155 × 30 × 10 mm slim aluminum alloy body'],
      ['Compatibility','Computer-adapter use appears'],
      ['Specification note','Full engineering datasheet, golden sample and FOB quotation provided per project']
    ],
    packagingClaims:[
      ['Price: 10-100 pieces','US$3.10 / piece'],
      ['Price: 100-500 pieces','US$2.95 / piece'],
      ['MOQ','10 pieces'],
      ['Logo customization','Logo supported'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval'],
      ['Packaging','Retail or neutral packaging by project']
    ] },
  { model:'YBD-CX11 11-in-1 USB-C Hub 3.0 Multiport Adapter', slug:'/products/hubs-docking/jl-cx11-11-in-1-usb-c-hub/', family:'Hub & Dock', interface:'USB-C host docking station with USB 3.0, USB 2.0, HDMI, VGA, RJ45, SD, TF, AUX and Type-C/PD functions', power:'100W PD', dataRate:'USB 3.0 interface type; USB port map lists 3.0*1 + 2.0*3; transfer performance requires confirmation', video:'4K@30Hz HDMI and VGA; display behavior requires host, monitor and mode confirmation', material:'Aluminum alloy / ABS + aluminum alloy', lengths:'Integrated short host cable; cable length requires confirmation', bestFor:'Laptop docking, office workstation, tablet productivity, reseller and private-label programs that need an 11-port USB-C adapter with HDMI, VGA, Ethernet, card reader and PD functions', customization:['Custom logo supported','OEM/ODM customization by project','Color box packaging','Exact port matrix locked before sample approval'], proofStatus:'Reference title, commercial terms, parameter screenshot and product images captured', detailReady:true, cardLabel:'11-in-1 USB-C hub', cardFacts:[{label:'50-100 pcs',value:'US$5.80 / piece'},{label:'100-500 pcs',value:'US$5.60 / piece'},{label:'500+ pcs',value:'US$5.50 / piece'},{label:'1000+ pcs',value:'US$5.30 / piece'}],
    images:[
      {src:'/images/products/jl-cx11-11-in-1-usb-c-hub/01-main-fit.webp',alt:'YBD-CX11 11-in-1 USB-C hub with HDMI, VGA, RJ45, SD, TF, USB, AUX and Type-C connection',label:'Port overview'},
      {src:'/images/products/jl-cx11-11-in-1-usb-c-hub/02-port-layout.webp',alt:'11-in-1 USB-C hub connected to a laptop with labeled Ethernet, VGA, HDMI, SD, TF, AUX, USB-C, USB 3.0 and USB 2.0 ports',label:'11-in-1 port layout'},
      {src:'/images/products/jl-cx11-11-in-1-usb-c-hub/03-tablet-use.webp',alt:'YBD-CX11 USB-C hub connected to an iPad with keyboard and mouse for office use',label:'Tablet workstation use'},
      {src:'/images/products/jl-cx11-11-in-1-usb-c-hub/04-4k-hdmi.webp',alt:'YBD-CX11 USB-C hub connected from laptop to display with 4K UHD HDMI at 30Hz',label:'Listed 4K HDMI use'}
    ],
    featureHighlights:[
      {title:'Port matrix',value:'11-in-1',note:'Confirm exact port count, simultaneous-use behavior and host compatibility before order.',image:'/images/products/jl-cx11-11-in-1-usb-c-hub/02-port-layout.webp',alt:'11-in-1 USB-C hub port layout with Ethernet, VGA, HDMI, card reader, USB and Type-C labels'},
      {title:'Display output',value:'4K@30Hz',note:'HDMI 4K@30Hz and VGA are or; source device, monitor and display mode require validation.',image:'/images/products/jl-cx11-11-in-1-usb-c-hub/04-4k-hdmi.webp',alt:'USB-C hub connected to a display with 4K UHD HDMI'},
      {title:'Customization',value:'Logo supported',note:'Custom logo and OEM/ODM requirements should be reviewed with artwork, order quantity and packaging before production.',image:'/images/products/jl-cx11-11-in-1-usb-c-hub/03-tablet-use.webp',alt:'USB-C hub in tablet workstation use case'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','11 in 1 USB C Hub 3.0 Multiport Adapter 4K HDMI VGA Gigabit Ethernet 100W PD SD TF Card Reader Type-C Laptop Docking Station'],
      ['Model number','YBD-CX11'],
      ['Brand name','YBD'],
      ['Product format','11-in-1 USB-C hub / laptop docking station'],
      ['Ports','>= 10 per parameter screenshot; title states 11 in 1'],
      ['Interface type','USB 3.0'],
      ['USB port map','3.0*1 + 2.0*3'],
      ['Function','Data Transfer + Charging'],
      ['Power delivery','100W PD'],
      ['HDMI version','4K@30Hz'],
      ['Video ports','HDMI and VGA /'],
      ['RJ45 Gigabit Speed','100Mbps per screenshot despite title saying Gigabit Ethernet; resolve before publishing a gigabit claim'],
      ['Card reader','SD and TF card reader /'],
      ['Material','Aluminum Alloy; ABS + Aluminum alloy'],
      ['Color','Grey'],
      ['Products status','Stock'],
      ['Package','Color Box'],
      ['Place of origin','Guangdong, China'],
      ['Warranty','12 months'],
      ['Certification','RoHS; CE; FCC — model scope and available upon RFQ']
    ],
    packagingClaims:[
      ['Price: 50-100 pieces','US$5.80 / piece'],
      ['Price: 100-500 pieces','US$5.60 / piece'],
      ['Price: 500+ pieces','US$5.50 / piece'],
      ['Price: 1000+ pieces','US$5.30 / piece'],
      ['Customization','Customization supported'],
      ['Logo customization','Logo can be added'],
      ['Packaging','Color box'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'10-in-1 Type-C Hub Multiport Docking Adapter', slug:'/products/hubs-docking/10-in-1-type-c-hub/', family:'Hub & Dock', interface:'USB-C host input with HDMI, VGA, RJ45, USB, SD/TF, 3.5 mm and PD ports', power:'PD charging', dataRate:'USB data ports', video:'HDMI and VGA outputs', material:'Metallic hub enclosure', lengths:'Integrated short host cable; cable length requires confirmation', bestFor:'Laptop accessory, office workstation, reseller and private-label hub programs that need a compact 10-port USB-C adapter', customization:['Logo by project','Packaging by project','Port labeling / artwork by quotation','Exact port matrix locked before sample approval'], proofStatus:'factory reference sheet link and product image captured', detailReady:true, cardLabel:'10-in-1 USB-C hub', cardFacts:[{label:'Price',value:'US$13 / piece'},{label:'MOQ',value:'50 pcs'},{label:'Ports',value:'10-in-1'}],
    images:[
      {src:'/images/products/10-in-1-type-c-hub/01-main-fit.webp',alt:'Silver 10-in-1 Type-C hub with labeled HDMI, VGA, RJ45, USB, card reader, audio and PD ports',label:'Supplier product image'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','10 in 1 Type-C Hub'],
      ['Product format','USB-C multiport hub / docking adapter'],
      ['Host interface','Type-C / USB-C host connector'],
      ['Visible port map','PD, HDMI, RJ45, VGA, USB, SD, TF and 3.5 mm audio ports are'],
      ['Video outputs','HDMI and VGA'],
      ['Network','RJ45 Ethernet port'],
      ['Power delivery','PD charging port'],
      ['Card reader','SD and TF card reader slots'],
      ['USB ports','Multiple USB-A data ports'],
      ['Audio','3.5 mm audio port'],
      ['Color / housing','Silver metallic hub body'],
      ['Specification note','Full engineering datasheet, golden sample and FOB quotation provided per project']
    ],
    packagingClaims:[
      ['Unit price','US$13 / piece'],
      ['MOQ','50 pieces'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval'],
      ['Packaging','Retail or neutral packaging by project']
    ] },
  { model:'YBD-P150 USB-A + USB-C Dual-Port Wall Charger', slug:'/products/chargers/jl-p150-dual-port-wall-charger/', family:'Charger', interface:'USB-A + USB-C dual-port option; USB-C-only image also', power:'Supplier title/images state 20W while attributes state 65W; configuration conflict requires confirmation', dataRate:'Not applicable', video:'Not applicable', material:'PC fireproof-material and ABS descriptions', lengths:'US / EU plug options; no cable bundle confirmed', bestFor:'Mobile-phone, tablet and private-label wall-charger sourcing programs', customization:['White color','US / EU plug','USB-C or USB-A + USB-C listing options','Packaging customization from 500 pieces'], proofStatus:'Factory reference captured; port version, output map, protocol, protection, safety and compliance require model-level evidence', detailReady:true, cardLabel:'USB-A + USB-C', cardFacts:[{label:'Power',value:'20W / 65W conflict'},{label:'Ports',value:'USB-A + USB-C'},{label:'Plug',value:'US / EU'}],
    images:[
      {src:'/images/products/jl-p150-dual-port-charger/01-main.webp',alt:'White wall charger with USB-A and USB-C output ports and EU plug',label:'Dual-port product view'},
      {src:'/images/products/jl-p150-dual-port-charger/02-feature.webp',alt:'the USB-C-only wall charger variant',label:'Listed USB-C variant'},
      {src:'/images/products/jl-p150-dual-port-charger/03-detail.webp',alt:'the PD20W and QC3.0 charger description',label:'Listed 20W description'},
      {src:'/images/products/jl-p150-dual-port-charger/04-charger.webp',alt:'Product illustration of charger protection functions',label:'Protection description'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Dual Port Wall Charger with PD, USB Type-C and QC3.0; title states 20W'],
      ['Model number','YBD-P150'],
      ['Brand name','YBD Global'],
      ['Type','Power Supply Adapter; Universal Adapter; Fast Charger; Desktop Charger'],
      ['Port','1 × USB plus Type-C; page also shows a USB-C-only option'],
      ['Input','100–240V, 50–60Hz'],
      ['Output entries','9V/2A; 5V/3A; 9V/3A; 12V/3A; 15V/3A; 20V/3.25A; 12V/2.5A; 15V/2A'],
      ['Output-power attribute','65W — conflicts with 20W title and product image'],
      ['Function','QC3.0; PD; PD 3.0'],
      ['Protection','Short circuit; over-charging; overcurrent; overvoltage'],
      ['Additional protection description','Supplier description also mentions temperature and overpower protection — confirmed by selected SKU'],
      ['Material','PC fireproof material; ABS'],
      ['Usage','Universal; laptop; mobile-phone charging'],
      ['Plug options','US / EU'],
      ['USB-port entry','Type-C + USB port'],
      ['Color','White'],
      ['Place of origin','Guangdong, China'],
      ['Warranty','12 months — confirmed by quotation'],
      ['Certificate listings','FCC; CE Declaration of Conformity; RoHS; CE — model scope and available upon RFQ'],
      ['Source inconsistency','20W title/image, 65W attribute and USB-C-only/dual-port images appear on one listing']
    ],
    packagingClaims:[
      ['Listing price / MOQ snapshot','US$1.25–1.55; minimum order 100 pieces — reconfirm by quotation'],
      ['Selling units','Single item'],
      ['Single package size','23 × 17 × 2 cm'],
      ['Single gross weight','0.2 kg'],
      ['Packaging customization','From +US$0.30/piece; minimum 500 pieces — reconfirm by quotation'],
      ['Lead time: 1–300 pieces','7 days — current quotation confirmation required'],
      ['Lead time: over 300 pieces','To be negotiated']
    ] },
  { model:'YBD-S5 15W 3-in-1 Magnetic Wireless Charger', slug:'/products/chargers/jl-s5-3-in-1-wireless-charger/', family:'Charger', interface:'Type-C power input; three wireless charging positions', power:'Supplier lists phone up to 15W, watch 2.5W and earphone 5W', dataRate:'Not applicable', video:'Magnetic phone holder and rotating display position; device fit requires confirmation', material:'PC fireproof material and ABS; one product reference image additionally states PMMA', lengths:'Desktop charging station; 107 × 66 × 66 mm in product reference image', bestFor:'Mobile-accessory, desktop-charging and private-label 3-in-1 wireless-charger programs', customization:['Dark grey / gun color listing descriptions','Universal socket-standard selection','Packaging customization from 500 pieces','Logo and device-fit matrix require confirmation'], proofStatus:'Factory reference captured; model identity, input, wireless output, magnetic compatibility, safety and compliance require source evidence', detailReady:true, cardLabel:'3-in-1 wireless', cardFacts:[{label:'Phone',value:'Up to 15W'},{label:'Devices',value:'Phone · watch · earbuds'},{label:'Input',value:'Type-C'}],
    images:[
      {src:'/images/products/jl-s5-wireless-charger/01-main.webp',alt:'Dark grey 3-in-1 magnetic wireless charging station',label:'Product view'},
      {src:'/images/products/jl-s5-wireless-charger/03-detail.webp',alt:'phone, watch and earphone charging positions',label:'Three-device layout'},
      {src:'/images/products/jl-s5-wireless-charger/04-charger.webp',alt:'Product illustration of foreign-object detection for the wireless charger',label:'Protection description'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','15W 3-in-1 Magnetic Wireless Charger for Phone, Watch and Earphone'],
      ['Model number','YBD-S5 display model; original factory reference includes conflicting model references'],
      ['Brand name','YBD Global'],
      ['Product name','3 in 1 Wireless Charger'],
      ['Type','Fast Charger; Wireless Charger; 3 in 1 Wireless Charging Station'],
      ['Port','Type-C'],
      ['Input entries','Attribute table: 100–240V/0.2A; parameter image: 5V/3A or 9V/3A'],
      ['Output entries','5V/1A; 5V/1.2A; 5V/1.5A'],
      ['Output-power entries','15W; 2.5W; 5W'],
      ['Supplier output mapping','Phone up to 15W'],
      ['Additional phone power entry','15W / 10W / 7.5W / 5W automatic identification'],
      ['Function','Wireless charger'],
      ['Feature','Magnetic wireless charging; supplier description also lists automatic 180° rotation'],
      ['Protection','Short circuit; OVP; OTP; OLP; OCP; low tension; over-charging; overcurrent; overvoltage'],
      ['Additional protection description','Foreign-object detection and EMF shielding are stated in supplier content — confirmed by selected SKU'],
      ['Material','PC fireproof material; ABS; product reference image additionally states PMMA'],
      ['Private mold','Yes'],
      ['Usage','Mobile phone; earphone; smart watch; universal'],
      ['Color','Dark Grey; product reference image says gun color'],
      ['Dimensions / weight in image','107 × 66 × 66 mm; 248 ± 5 g'],
      ['Place of origin','Guangdong, China'],
      ['Warranty','12 months — confirmed by quotation'],
      ['Certificate listings','FCC; CE Declaration of Conformity; RoHS; CE — model scope and available upon RFQ'],
      ['Source inconsistency','Original listing model references and AC-input vs Type-C DC-input data require an exact SKU sheet']
    ],
    packagingClaims:[
      ['Listing price tiers','US$9.90 at 10–199; US$9.74 at 200–4,999; US$9.20 at 5,000–9,999; US$8.72 at 10,000+ — reconfirm'],
      ['Selling units','Single item'],
      ['Single package size','7.2 × 7.2 × 13.2 cm'],
      ['Single gross weight','0.3 kg'],
      ['Packaging customization','From +US$0.30/piece; minimum 500 pieces — reconfirm by quotation'],
      ['Lead time: 1–100 pieces','7 days — current quotation confirmation required'],
      ['Lead time: over 100 pieces','To be negotiated']
    ] },
  { model:'GaN 25W PD 3.0 Compact USB-C Travel Wall Charger', slug:'/products/chargers/gan-25w-usb-c-wall-charger/', family:'Charger', interface:'Single USB-C / Type-C output wall charger format; EU-style plug', power:'25W, PD3.0 and GaN fast-charge supported', dataRate:'Not applicable', video:'Not applicable', material:'Compact wall-charger shell in black and white; GaN gallium nitride supported', lengths:'Travel wall charger; no cable bundle confirmed in reference specification sheet', bestFor:'Wholesale mobile-phone charger, USB-C Samsung, iPhone and travel wall-charger programs needing low MOQ review and private-label quotation', customization:['MOQ 500 pcs','500-1000 pcs: US$3.00 / piece','1000+ pcs: US$2.90 / piece','OEM/ODM','Logo, plug type, packaging and certification market by quotation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'GaN 25W USB-C charger', cardFacts:[{label:'MOQ',value:'500 pcs'},{label:'500-1000 pcs',value:'US$3.00 / piece'},{label:'1000+ pcs',value:'US$2.90 / piece'},{label:'Port',value:'USB-C'}],
    images:[
      {src:'/images/products/gan-25w-usb-c-wall-charger/01-main-clean.webp',alt:'Black and white portable GaN 25W USB-C wall charger with PD3.0 and OEM ODM',label:'Product view'},
      {src:'/images/products/gan-25w-usb-c-wall-charger/02-gan-fast-charge.webp',alt:'GaN 25W fast-charge wall charger image showing black and white charger variants with Type-C single interface',label:'GaN fast-charge'},
      {src:'/images/products/gan-25w-usb-c-wall-charger/03-laptop-use.webp',alt:'Single-port GaN 25W wall charger connected to a laptop charging setup',label:'Device charging use'},
      {src:'/images/products/gan-25w-usb-c-wall-charger/04-gan-chip.webp',alt:'Illustration showing GaN chip technology for fast charge and upgrade',label:'GaN chip'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 500 pcs',note:'User-supplied quotation tiers are recorded for RFQ review and should be reconfirmed before order.',image:'/images/products/gan-25w-usb-c-wall-charger/01-main-clean.webp',alt:'Black and white GaN 25W USB-C wall charger variants'},
      {title:'Power',value:'25W PD3.0',note:'25W, PD3.0 and GaN are',image:'/images/products/gan-25w-usb-c-wall-charger/02-gan-fast-charge.webp',alt:'GaN 25W fast-charge charger variants'},
      {title:'Private label',value:'OEM/ODM',note:'Logo, packaging, plug standard and certification market should be locked before sample or mass production.',image:'/images/products/gan-25w-usb-c-wall-charger/04-gan-chip.webp',alt:'GaN chip technology illustration'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','Wholesale Portable GaN 25W Power Adapter Type-C PD Charger Mobile Phone Travel Wall Charger for USB-C Samsung Iphone'],
      ['Product format','Portable wall charger / travel power adapter'],
      ['Power Output','25W USB-C PD fast charging output'],
      ['Fast-Charge Protocol','USB-C PD 3.0 fast charging'],
      ['Technology','GaN / gallium nitride'],
      ['Port','Type-C single interface and USB-C supported'],
      ['Device use','Mobile phone, Samsung, iPhone and laptop-use image'],
      ['Color','Black and white charger variants'],
      ['OEM/ODM','OEM/ODM'],
      ['Source boundary','Fast-charge percentage and GaN technology claims are treated as supplier/listing until model-level evidence is provided']
    ],
    packagingClaims:[
      ['MOQ','500 pieces'],
      ['Price: 500-1000 pieces','US$3.00 / piece'],
      ['Price: 1000+ pieces','US$2.90 / piece'],
      ['Customization','OEM/ODM; logo, plug, packaging and certification market by quotation'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval'],
      ['Packaging','Retail or neutral packaging by project']
    ] },
  { model:'20W PD USB-C Fast Wall Charger Adapter (US / EU / UK Plug)', slug:'/products/chargers/20w-usb-c-fast-wall-adapter/', family:'Charger', interface:'Single USB-C output wall adapter; EU / US / UK plug options and require selected-plug confirmation', power:'20W', dataRate:'Not applicable', video:'Not applicable', material:'White compact wall-adapter housing', lengths:'Travel wall adapter; cable not included unless confirmed by selected package', bestFor:'Private-label 20W USB-C wall charger programs for phone, camera, travel and accessory bundles', customization:['MOQ 100 pcs','100-499 pcs: US$1.50 / piece','500-1000 pcs: US$1.45 / piece','1000+ pcs: US$1.20 / piece','Custom packaging supported','Logo supported','EU / US / UK plug options'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'20W USB-C charger', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'100-499 pcs',value:'US$1.50 / piece'},{label:'500-1000 pcs',value:'US$1.45 / piece'},{label:'1000+ pcs',value:'US$1.20 / piece'}],
    images:[
      {src:'/images/products/20w-usb-c-fast-wall-adapter/01-main-white.webp',alt:'White 20W USB-C fast wall adapter with US plug pins and size and weight',label:'Product view'},
      {src:'/images/products/20w-usb-c-fast-wall-adapter/02-packaging.webp',alt:'20W USB-C power adapter with retail box and US FCC certified packaging',label:'Packaging'},
      {src:'/images/products/20w-usb-c-fast-wall-adapter/03-usb-c-port.webp',alt:'Close-up of single USB-C port on compact white 20W wall charger',label:'USB-C port'},
      {src:'/images/products/20w-usb-c-fast-wall-adapter/04-us-plug.webp',alt:'US standard plug view of white 20W USB-C charger with FCC certified',label:'US plug'},
      {src:'/images/products/20w-usb-c-fast-wall-adapter/05-dimensions.webp',alt:'Dimension drawing for white 20W USB-C wall charger showing 27.4 mm, 42.7 mm and 41.5 mm measurements',label:'Dimension'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'User-supplied price tiers are recorded for RFQ review and should be reconfirmed before order.',image:'/images/products/20w-usb-c-fast-wall-adapter/01-main-white.webp',alt:'White 20W USB-C wall adapter on blue background'},
      {title:'Charger format',value:'Single USB-C port',note:'Images show a compact single-port USB-C wall adapter',image:'/images/products/20w-usb-c-fast-wall-adapter/03-usb-c-port.webp',alt:'Single USB-C output port on white wall charger'},
      {title:'Private label',value:'Packaging and logo supported',note:'Custom packaging, logo, plug standard and certification market should be locked before sample or mass production.',image:'/images/products/20w-usb-c-fast-wall-adapter/02-packaging.webp',alt:'20W USB-C power adapter with packaging box'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','High quality 20W Electric Power Charger Type-C Fast Wall Adapter Travel Charger for iPhone 17 18 Pro Max Camera EU US UK Plug'],
      ['Product format','Compact travel wall adapter / USB-C fast charger'],
      ['Power','20W and reference product views'],
      ['Port','Single USB-C output'],
      ['Plug','US plug; EU / US / UK plug options and require selected-plug confirmation'],
      ['Device use','iPhone 17, iPhone 18 Pro Max, camera and travel use; compatibility requires sample and device confirmation'],
      ['Dimensions','41.5 × 42.7 × 27.5 mm'],
      ['Weight','45.8 g product image; packaged image also shows 60 g, requiring selected-package confirmation'],
      ['Certification','US FCC Certified appears in supplied packaging/plug images; certificate scope and model number require documents'],
      ['Source boundary','Output profile, plug standards, certification and compatibility remain supplier/listing until model-level evidence is provided']
    ],
    packagingClaims:[
      ['MOQ','100 pieces'],
      ['Price: 100-499 pieces','US$1.50 / piece'],
      ['Price: 500-1000 pieces','US$1.45 / piece'],
      ['Price: 1000+ pieces','US$1.20 / piece'],
      ['Customization','Custom packaging and logo supported'],
      ['Packaging','Box size 96 × 67 × 30 mm'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'45W PD USB-C Wall Charger with OTP Protection (US / EU / UK / AU)', slug:'/products/chargers/45w-pd-usb-c-wall-charger/', family:'Charger', interface:'Single USB-C output wall charger; US / EU / UK / AU plug options and require selected-plug confirmation', power:'45W and PD output supported', dataRate:'Not applicable', video:'Not applicable', material:'Black compact wall-adapter housing', lengths:'Wall charger with optional Type-C cable bundle; cable specification and length require selected-package confirmation', bestFor:'Private-label 45W USB-C PD wall charger programs for phones, earphones, smart watches, cameras and travel accessory bundles', customization:['MOQ 100 pcs','45W with Type-C cable: US$3.50 / piece','45W without Type-C cable: US$3.20 / piece','US / EU / UK / AU plug options','Retail packaging; artwork, barcode and carton data require confirmation'], proofStatus:'Reference title, commercial terms and product images captured', detailReady:true, cardLabel:'45W PD USB-C charger', cardFacts:[{label:'MOQ',value:'100 pcs'},{label:'With cable',value:'US$3.50 / piece'},{label:'Without cable',value:'US$3.20 / piece'},{label:'Plug',value:'US/EU/UK/AU'}],
    images:[
      {src:'/images/products/45w-pd-usb-c-wall-charger/01-main.webp',alt:'Black 45W PD USB-C wall charger with single USB-C port and US plug pins',label:'Product view'},
      {src:'/images/products/45w-pd-usb-c-wall-charger/02-size-weight.webp',alt:'45W US standard USB-C wall charger image showing 80 g weight and 52 by 53 by 30 mm size',label:'Size and weight'},
      {src:'/images/products/45w-pd-usb-c-wall-charger/03-packaging.webp',alt:'45W PD adapter in retail tray with USB-C packaging and total weight and box size',label:'Packaging'},
      {src:'/images/products/45w-pd-usb-c-wall-charger/04-box-spec.webp',alt:'45W PD USB-C travel adapter package front and back with input output and box size',label:'Box specification'}
    ],
    featureHighlights:[
      {title:'Order terms',value:'MOQ 100 pcs',note:'User-supplied quotation tiers are recorded for RFQ review and should be reconfirmed before order.',image:'/images/products/45w-pd-usb-c-wall-charger/01-main.webp',alt:'Black 45W PD USB-C wall charger'},
      {title:'Bundle option',value:'With or without Type-C cable',note:'The request lists two price options; cable length, e-marker, current rating and package contents require selected-package confirmation.',image:'/images/products/45w-pd-usb-c-wall-charger/04-box-spec.webp',alt:'45W PD adapter package with Type-C cable'},
      {title:'Protection',value:'OTP',note:'OTP protection is treated as a title/listing until the internal design, test data and selected SKU evidence are provided.',image:'/images/products/45w-pd-usb-c-wall-charger/02-size-weight.webp',alt:'45W USB-C wall charger with size and weight'}
    ],
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','45W PD USB-C Wall Charger with OTP Protection for Phones Earphones Smart Watches & Cameras (US/EU/UK/AU)'],
      ['Product format','Compact travel wall adapter / USB-C PD fast charger'],
      ['Power','45W and reference product views'],
      ['Fast-Charge Protocol','USB-C PD / PPS 45W multi-voltage fast charging'],
      ['Safety Protection','Over-temperature (OTP), over-current & short-circuit protection'],
      ['Port','Single USB-C output'],
      ['Plug','US plug; US / EU / UK / AU plug options and require selected-plug confirmation'],
      ['Device use','Phones, earphones, smart watches and cameras; compatibility requires sample and device confirmation'],
      ['Dimensions','52 × 53 × 30 mm'],
      ['Weight','80 g charger image; 93.3 g total weight in packaging image; confirm selected package'],
      ['Certification','CE mark appears on supplied packaging image; certificate scope and model number require documents'],
      ['Source boundary','Output profile, OTP, plug standards, certification, cable bundle and compatibility remain supplier/listing until model-level evidence is provided']
    ],
    packagingClaims:[
      ['MOQ','100 pieces'],
      ['Price: 45W with Type-C cable','US$3.50 / piece'],
      ['Price: 45W without Type-C cable','US$3.20 / piece'],
      ['Packaging','Box size 123 × 68 × 30 mm'],
      ['Package weight','Total weight 93.3 g in supplied packaging image; confirm selected package'],
      ['Cable Bundle Option','Available standalone or bundled with 1m USB-C to USB-C fast charging cable'],
      ['Lead time','Samples 3–5 business days; mass production 12–18 business days after approval']
    ] },
  { model:'100W USB 3.2 20Gbps USB-C Full-Feature Cable', slug:'/products/usb-cables/usb-3-2-20gbps-100w-cable/', family:'USB Cable', interface:'USB-C to USB-C; supplier lists USB 3.2 connector', power:'Supplier lists PD 3.0, 100W, 20V/5A and 5A fast charging', dataRate:'Supplier lists USB 3.2 / 20 Gbps and Thunderbolt 3 support', video:'Supplier lists up to 8K at 60Hz', material:'PVC jacket; conductor described as both tinned copper and pure copper; shielding details require confirmation', lengths:'0.25 m / 0.5 m / 1 m / 1.5 m / 2 m', bestFor:'Laptop, dock, external-storage, display and high-performance USB-C accessory programs', customization:['Black color','Five lengths','Polybag','Logo, construction and packaging require quotation'], proofStatus:'Factory reference captured; USB version, Thunderbolt compatibility, data rate, video, power and compliance require model-level evidence', detailReady:true, cardFacts:[{label:'Power',value:'100W'},{label:'Data',value:'20 Gbps'},{label:'Display',value:'8K / 60Hz'}],
    usbSelection:{pair:'cc', watts:100, pd:true, gbps:20},
    images:[
      {src:'/images/products/usb32-20gbps-100w/01-main.webp',alt:'Black USB-C to USB-C PVC cable with supplier performance labels on the connector housings',label:'Product view'},
      {src:'/images/products/usb32-20gbps-100w/02-feature.webp',alt:'Product reference image listing 100W, 8K and 20Gbps functions and cable lengths',label:'Listed full-function format'},
      {src:'/images/products/usb32-20gbps-100w/03-detail.webp',alt:'Product reference image illustrating the 100W PD charging function',label:'Listed charging function'},
      {src:'/images/products/usb32-20gbps-100w/04-cable.webp',alt:'Product reference image illustrating the 20Gbps data-transfer function',label:'Listed data function'}
    ],
    sourceLabel:'Factory production specification',
    sourceSnapshot:'Dongguan direct-factory specification; formal datasheet, golden sample and FOB quotation provided per project.',
    supplierClaims:[
      ['Listing title','PD100W USB 3.2 20Gbps Thunderbolt 3 Type-C to Type-C PVC Cable with 8K 60Hz'],
      ['Model number','Not stated in the supplied listing fields'],
      ['Brand name','YBD Global'],
      ['USB type / interface','Type-C / USB-Type-C'],
      ['Connectors','USB 3.2 connector'],
      ['Type','type-c usb cable; Fast charging cable'],
      ['Function','5A Fast Charging'],
      ['Power description','PD 3.0'],
      ['Data description','USB 3.2'],
      ['Compatibility description','Thunderbolt 3 support — not presented as certification'],
      ['Video description','Up to 8K at 60Hz — exact mode and test conditions pending'],
      ['Material / jacket','PVC / PVC'],
      ['Conductor','Tinned Copper; Pure Copper — construction wording requires clarification'],
      ['Additional construction claim','Supplier description mentions thickened tinned-copper core and multilayer shielding — records pending'],
      ['Use','Mobile phone; computer'],
      ['Private mold','Yes'],
      ['Color','Black'],
      ['Cable lengths','0.25 m; 0.5 m; 1 m; 1.5 m; 2 m'],
      ['Package','Polybag'],
      ['Place of origin','Guangdong, China'],
      ['Warranty','12 months — confirmed by quotation'],
      ['Certification listing','CE; RoHS; FCC; EN 55032 — model scope and available upon RFQ']
    ],
    packagingClaims:[
      ['Listing price / MOQ snapshot','US$1.18–1.89; minimum order 200 pieces — reconfirm by quotation'],
      ['Selling units','Single item'],
      ['Single package size','15 × 15 × 15 cm'],
      ['Single gross weight','0.1 kg'],
      ['Lead time: 1–500 pieces','7 days — current quotation confirmation required'],
      ['Lead time: over 500 pieces','To be negotiated']
    ] },
];

const CURATED_ROUTES: Record<string, string[]> = {
  '/solutions/': [
    '/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/',
    '/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/',
    '/products/displayport-cables/displayport-2-1-cable/',
    '/products/hubs-docking/10-in-1-type-c-hub/',
    '/products/chargers/gan-25w-usb-c-wall-charger/',
  ],
  '/solutions/wholesalers-distributors/': [
    '/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/',
    '/products/usb-cables/factory-direct-60w-dual-type-c-cable/',
    '/products/hdmi-cables/4k-hdmi-v2-0-cable/',
    '/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/',
    '/products/hubs-docking/justlink-8-in-1-usb-c-hub/',
    '/products/chargers/20w-usb-c-fast-wall-adapter/',
  ],
  '/solutions/brands-private-label/': [
    '/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/',
    '/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/',
    '/products/hubs-docking/dual-head-8-in-1-aluminium-hub/',
    '/products/chargers/gan-25w-usb-c-wall-charger/',
    '/products/chargers/45w-pd-usb-c-wall-charger/',
  ],
  '/solutions/retail-ecommerce/': [
    '/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/',
    '/products/usb-cables/durable-pd-100w-nylon-braided-usb-c-cable/',
    '/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/',
    '/products/hubs-docking/jl-cx11-11-in-1-usb-c-hub/',
    '/products/chargers/jl-p150-dual-port-wall-charger/',
    '/products/chargers/jl-s5-3-in-1-wireless-charger/',
  ],
  '/oem-odm/': [
    '/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/',
    '/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/',
    '/products/displayport-cables/displayport-2-1-cable/',
    '/products/hubs-docking/dual-head-8-in-1-aluminium-hub/',
    '/products/chargers/45w-pd-usb-c-wall-charger/',
  ],
  '/oem/usb-cable-manufacturer/': [
    '/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/',
    '/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/',
    '/products/usb-cables/pd-100w-usb-c-to-c-braided-cable/',
    '/products/usb-cables/100w-pd-double-elbow-usb-c-to-c-cable/',
    '/products/usb-cables/factory-direct-60w-dual-type-c-cable/',
  ],
  '/oem/hdmi-cable-manufacturer/': [
    '/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/',
    '/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/',
    '/products/hdmi-cables/4k-hdmi-v2-0-cable/',
    '/products/hdmi-cables/4k-30hz-usb-c-to-hdmi-adapter/',
  ],
  '/oem/displayport-cable-manufacturer/': [
    '/products/displayport-cables/displayport-2-1-cable/',
    '/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/',
    '/products/displayport-cables/ultra-clear-8k-dp-1-4-cable/',
    '/products/displayport-cables/usb-c-to-dp-8k-60hz-cable/',
  ],
  '/oem/usb-hub-docking-station-manufacturer/': [
    '/products/hubs-docking/dual-head-8-in-1-aluminium-hub/',
    '/products/hubs-docking/justlink-8-in-1-usb-c-hub/',
    '/products/hubs-docking/10-in-1-type-c-hub/',
    '/products/hubs-docking/jl-cx11-11-in-1-usb-c-hub/',
  ],
  '/oem/usb-c-charger-manufacturer/': [
    '/products/chargers/gan-25w-usb-c-wall-charger/',
    '/products/chargers/45w-pd-usb-c-wall-charger/',
    '/products/chargers/20w-usb-c-fast-wall-adapter/',
    '/products/chargers/jl-p150-dual-port-wall-charger/',
    '/products/chargers/jl-s5-3-in-1-wireless-charger/',
  ],
  '/products/usb-cables/usb4/': [
    '/products/usb-cables/thunderbolt-5-usb-c-80gbps-240w-cable/',
    '/products/usb-cables/usb4-40gbps-fpc-short-data-cable-13cm/',
    '/products/usb-cables/usb-3-2-20gbps-100w-cable/',
    '/products/usb-cables/20gbps-pd-100w-type-c-to-type-c-usb3-2-cable/',
  ],
  '/products/hdmi-cables/hdmi-2-1/': [
    '/products/hdmi-cables/high-quality-8k-uhd-hdmi-2-1-cable/',
    '/products/hdmi-cables/ultra-clear-8k-hdmi-2-1-cable/',
  ],
  '/products/displayport-cables/dp-2-1/': [
    '/products/displayport-cables/displayport-2-1-cable/',
    '/products/displayport-cables/dp21-type-c-to-dp-16k-bidirectional-cable/',
  ],
  '/products/chargers/gan/': [
    '/products/chargers/gan-25w-usb-c-wall-charger/',
    '/products/chargers/45w-pd-usb-c-wall-charger/',
    '/products/chargers/20w-usb-c-fast-wall-adapter/',
    '/products/chargers/jl-p150-dual-port-wall-charger/',
  ],
};

export const findProductByRoute = (route:string) => products.find((p)=>p.slug===route);
export function isHighPowerPD(p:Product) {
  const spec = p.usbSelection;
  return spec?.pair === 'cc' && spec.pd === true && spec.watts !== undefined && spec.watts >= 100 && spec.watts <= 240;
}

export function productsForRoute(route:string) {
  if (route==='/' || route==='/products/') return products;
  if (route === '/products/usb-cables/high-power-pd/') return products.filter(isHighPowerPD);
  if (CURATED_ROUTES[route]) {
    const allowed = new Set(CURATED_ROUTES[route]);
    return products.filter(p => allowed.has(p.slug));
  }
  if (route.includes('/usb-cables')) return products.filter(p=>p.family==='USB Cable');
  if (route.includes('/hdmi-cables')) return products.filter(p=>p.family==='HDMI Cable');
  if (route.includes('/displayport-cables')) return products.filter(p=>p.family==='DisplayPort');
  if (route.includes('/hubs-docking')) return products.filter(p=>p.family==='Hub & Dock');
  if (route.includes('/chargers')) return products.filter(p=>p.family==='Charger');
  return [];
}
