import type { ImageMetadata } from 'astro';
import choose from '../../../assets/projects/kosu/screen-choose-role.webp';
import code from '../../../assets/projects/kosu/screen-join-code.webp';
import ready from '../../../assets/projects/kosu/screen-account-ready.webp';
import ownerHome from '../../../assets/projects/kosu/screen-owner-home.webp';
import ownerProperty from '../../../assets/projects/kosu/screen-owner-property.webp';
import ownerBills from '../../../assets/projects/kosu/screen-owner-bills.webp';
import ownerReport from '../../../assets/projects/kosu/screen-owner-report.webp';
import caretakerHome from '../../../assets/projects/kosu/screen-caretaker-home.webp';
import caretakerProof from '../../../assets/projects/kosu/screen-caretaker-proof.webp';
import caretakerComplaint from '../../../assets/projects/kosu/screen-caretaker-complaint.webp';
import caretakerRooms from '../../../assets/projects/kosu/screen-caretaker-rooms.webp';
import residentHome from '../../../assets/projects/kosu/screen-resident-home.webp';
import residentPay from '../../../assets/projects/kosu/screen-resident-pay.webp';
import residentReceipt from '../../../assets/projects/kosu/screen-resident-receipt.webp';
import residentComplaint from '../../../assets/projects/kosu/screen-resident-complaint.webp';
import three1 from '../../../assets/projects/kosu/landing-three-1.webp';
import three2 from '../../../assets/projects/kosu/landing-three-2.webp';
import three3 from '../../../assets/projects/kosu/landing-three-3.webp';
import four1 from '../../../assets/projects/kosu/landing-four-1.webp';
import four2 from '../../../assets/projects/kosu/landing-four-2.webp';
import four3 from '../../../assets/projects/kosu/landing-four-3.webp';
import four4 from '../../../assets/projects/kosu/landing-four-4.webp';
import avatar from '../../../assets/home/alfin.webp';
import mark from '../../../assets/projects/kosu/kosu-mark.svg';

/** App screens by the `image` key used in `src/content/projects/kosu.json`. */
export const screens: Record<string, ImageMetadata> = {
  'choose-role': choose,
  'join-code': code,
  'account-ready': ready,
  'owner-home': ownerHome,
  'owner-property': ownerProperty,
  'owner-bills': ownerBills,
  'owner-report': ownerReport,
  'caretaker-home': caretakerHome,
  'caretaker-proof': caretakerProof,
  'caretaker-complaint': caretakerComplaint,
  'caretaker-rooms': caretakerRooms,
  'resident-home': residentHome,
  'resident-pay': residentPay,
  'resident-receipt': residentReceipt,
  'resident-complaint': residentComplaint,
};

/** The landing page (603 x 11242 export) cut into 3 slices (desktop, mobile) and 4 slices (tablet). */
export const landingThree: ImageMetadata[] = [three1, three2, three3];
export const landingFour: ImageMetadata[] = [four1, four2, four3, four4];

export { avatar, mark };
