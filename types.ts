export interface AddressData {
  fullName: string | null;
  fullName_cn?: string | null;
  phoneNumber: string | null;
  streetAddress: string | null;
  streetAddress_cn?: string | null;
  city: string | null;
  city_cn: string | null;
  stateProvince: string | null;
  stateProvince_cn: string | null;
  stateProvinceCode: string | null;
  postalCode: string | null;
  country: string | null;
  country_cn: string | null;
  company?: string | null;
  company_cn?: string | null;
  email?: string | null;
}

export interface ParsingResult {
  data?: AddressData;
  error?: string;
}