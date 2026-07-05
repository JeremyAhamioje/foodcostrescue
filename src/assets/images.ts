/**
 * Remote image assets.
 *
 * Hero carousel slides are served from a public Cloudinary CDN, so they load
 * directly in the browser without being bundled. Each slide declares a `fit`:
 * full-bleed photos use `cover`, transparent product cutouts use `contain` so
 * the whole artwork stays visible inside the frame.
 */
export interface HeroSlide {
  src: string
  alt: string
  fit: 'cover' | 'contain'
}

/** Category photos for the "What we audit" auto-cycling carousel. */
export const AUDIT_IMAGES = {
  proteins:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783290609/5e6c15798684ab0afbf869f884dd986c_a2qfda.jpg',
  dryGoods:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783253144/1a932f5f516fdc07ec55b6a754c100b5_o2c89u.jpg',
  contracts:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783253416/cb0305f6549e47488a34e30c4abbe950_wnyezz.jpg',
  fees:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783253006/6d646538f0b377a8e2b5f7cbbc89176b_kh6fwx.jpg',
}

/** Product photos used as line-item avatars in the Solution audit table. */
export const SOLUTION_ITEM_IMAGES = {
  groundBeef:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783252127/24f7be9e9e90d5875e6491d9d0ea723b_cicggw.jpg',
  canolaOil:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783252311/Cadia_Canola_Oil_ng3ate.jpg',
  fuelSurcharge:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783252242/ddb68966ed0e759fbc85c7ce7e7e3793_jo6q9c.jpg',
  tomatoes:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783252324/61cf650a0fd277f09bc785d37f08cdd6_yrj6er.jpg',
}

/** Illustration for each step of the "How it works" image cards, in order. */
export const HOW_IT_WORKS_IMAGES = [
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265934/Gemini_Generated_Image_dlggljdlggljdlgg_zaknub.png',
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265938/Gemini_Generated_Image_muppy7muppy7mupp_h5nkwj.png',
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265939/Gemini_Generated_Image_lv4sq1lv4sq1lv4s_bruprf.png',
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265940/Gemini_Generated_Image_jagwlzjagwlzjagw_vktdka.png',
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265947/Gemini_Generated_Image_nswsg1nswsg1nsws_dm0r9f.png',
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783265948/Gemini_Generated_Image_6gm7jz6gm7jz6gm7_iq3ln4.png',
]

/** Visual for the risk-free guarantee banner. */
export const GUARANTEE_IMAGE =
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783271803/Gemini_Generated_Image_wgo7ckwgo7ckwgo7_zwxiby.png'

/** Illustrations for the Problem section's issue cards (transparent PNGs). */
export const PROBLEM_CARD_IMAGES = {
  pricesCreep:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783211163/What_Is_a_Merchant_Cash_Advance_-removebg-preview_lk3u7y.png',
  contractLapse:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783211163/download__21_-removebg-preview_lgodkr.png',
  rebatesUnapplied:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783211162/Lending_Money_PNG-removebg-preview_it5owd.png',
  phantomFees:
    'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783156939/Gemini_Generated_Image_6wn5jl6wn5jl6wn5-removebg-preview_uakel1.png',
}

/** Cinematic kitchen clip for the minimalist problem-statement band + its poster. */
export const PROBLEM_VIDEO =
  'https://res.cloudinary.com/dz6kxumoo/video/upload/v1783211517/Screen_Recording_2026-07-05_012835_w7djm3.mp4'
export const PROBLEM_VIDEO_POSTER =
  'https://res.cloudinary.com/dz6kxumoo/video/upload/so_1/Screen_Recording_2026-07-05_012835_w7djm3.jpg'

/** Assets for the recreated invoice card floated over the hero. */
export const INVOICE_BURGER =
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783178022/3700ef80f448d2a59dd80a78debce0c6-removebg-preview_nvfiz2.png'
export const INVOICE_FOOD_BG =
  'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783178011/Master_Homemade_Fast_Food_Classics_Easy_Recipes_for_Irresistible_Comfort_Food_fl4vpm.jpg'

/** Full-bleed hero background video (Cloudinary) + a still poster frame used
 *  as the loading fallback and for reduced-motion visitors. */
export const HERO_VIDEO =
  'https://res.cloudinary.com/dz6kxumoo/video/upload/v1783159761/Screen_Recording_2026-07-04_105814_n5zmwi.mp4'
export const HERO_VIDEO_POSTER =
  'https://res.cloudinary.com/dz6kxumoo/video/upload/so_1/Screen_Recording_2026-07-04_105814_n5zmwi.jpg'

/** Archived — the 3-slide hero carousel still consumes these; kept for reuse
 *  in a later section (see components/HeroCarousel.tsx). */
export const HERO_SLIDES: HeroSlide[] = [
  {
    src: 'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783156745/Gemini_Generated_Image_j00zkqj00zkqj00z_loah6e.jpg',
    alt: 'Live restaurant kitchen with foodcostrescue invoice and savings dashboards overlaid',
    fit: 'cover',
  },
  {
    src: 'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783156939/Gemini_Generated_Image_6wn5jl6wn5jl6wn5-removebg-preview_uakel1.png',
    alt: 'Supplier invoice under a magnifying glass flagging a $48 overcharge',
    fit: 'contain',
  },
  {
    src: 'https://res.cloudinary.com/dz6kxumoo/image/upload/v1783156997/Gemini_Generated_Image_vgezeavgezeavgez_r2iyak.png',
    alt: 'Invoice line items benchmarked against a market pricing database',
    fit: 'contain',
  },
]
