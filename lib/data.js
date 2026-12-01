import { BUSINESS } from "./site";

const ContactInfo = {
  contact_phone: BUSINESS.phoneDisplay.replace(/\s+/g, ""),
  contact_email: BUSINESS.email,
  address: `${BUSINESS.address.street}, ${BUSINESS.address.locality}, ${BUSINESS.address.postcode}`,
  facebook: BUSINESS.facebook,
};

const server_ip = "https://sushihanabibackend-production.up.railway.app";

export { ContactInfo, server_ip };
