import { PrescriptionRequestType } from '../models/prescription-request.model';

export const PRESCRIPTION_REQUEST_ICONS: Record<PrescriptionRequestType, string> = {
  labReport: 'assets/icons/icon_labs.svg',
  renewal: 'assets/icons/medicine.svg',
  freeText: 'assets/icons/message.svg',
};

export const PRESCRIPTION_REQUEST_FALLBACK_ICONS: Record<PrescriptionRequestType, string> = {
  labReport: 'flask',
  renewal: 'pills',
  freeText: 'envelope',
};

export function getPrescriptionRequestIcon(type: PrescriptionRequestType): string {
  return PRESCRIPTION_REQUEST_ICONS[type] || PRESCRIPTION_REQUEST_ICONS.freeText;
}

export function getPrescriptionRequestFallbackIcon(type: PrescriptionRequestType): string {
  return PRESCRIPTION_REQUEST_FALLBACK_ICONS[type] || PRESCRIPTION_REQUEST_FALLBACK_ICONS.freeText;
}

