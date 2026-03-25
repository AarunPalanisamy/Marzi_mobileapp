import { SvgXml } from 'react-native-svg';

const MARZI_LOGO_XML = `<svg preserveAspectRatio="xMidYMid meet" overflow="visible" viewBox="0 0 160 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 5">
<rect id="Rectangle 8" x="23.5537" y="13.6082" width="10.9205" height="32.202" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 9" x="44.5235" y="13.6082" width="10.9205" height="32.202" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 17" x="146.495" y="34.9344" width="10.8791" height="32.3247" rx="5.43954" transform="rotate(90 146.495 34.9344)" fill="#FFFFFF"/>
<rect id="Rectangle 18" x="146.495" y="13.6082" width="10.8791" height="26.5935" rx="5.43954" transform="rotate(90 146.495 13.6082)" fill="#FFFFFF"/>
<path id="Rectangle 19" d="M111.767 13.6837C114.681 13.401 117.06 15.8084 117.06 18.736C117.06 22.2027 113.727 24.4645 110.285 24.8736C107.433 25.2125 105.53 26.5676 103.209 28.2882C99.2295 31.2382 94.285 28.1518 94.286 23.1983C94.2862 21.9084 94.6094 20.6038 95.5185 19.6888C98.3727 16.8158 104.011 14.4363 111.767 13.6837Z" fill="#FFFFFF"/>
<rect id="Rectangle 12" x="80.2707" y="13.6082" width="10.9205" height="32.202" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 20" x="80.274" y="28.6498" width="10.9205" height="17.1655" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 13" x="94.2862" y="13.6082" width="10.9205" height="32.202" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 14" x="149.071" y="13.6082" width="10.9205" height="32.202" rx="5.46026" fill="#FFFFFF"/>
<rect id="Rectangle 16" x="149.08" width="10.9205" height="10.8613" rx="5.43066" fill="#FFFFFF"/>
<rect id="Rectangle 10" width="10.9001" height="40.7123" rx="5.45006" transform="matrix(0.713489 0.700666 -0.703374 0.71082 28.636 11.4236)" fill="#FFFFFF"/>
<rect id="Rectangle 11" width="10.9001" height="40.7123" rx="5.45006" transform="matrix(0.713489 0.700666 -0.703374 0.71082 49.8974 11.4236)" fill="#FFFFFF"/>
<rect id="Rectangle 15" width="10.9001" height="40.7123" rx="5.45006" transform="matrix(0.713489 0.700666 -0.703374 0.71082 140.757 11.4236)" fill="#FFFFFF"/>
<path id="Ellipse 1" d="M91.1964 29.7087C91.1964 38.4708 84.0662 45.574 75.2706 45.574C66.4751 45.574 59.3449 38.4708 59.3449 29.7087C59.3449 20.9465 66.4751 13.8434 75.2706 13.8434C84.0662 13.8434 91.1964 20.9465 91.1964 29.7087ZM69.7521 29.7087C69.7521 32.7449 72.2229 35.2062 75.2706 35.2062C78.3184 35.2062 80.7891 32.7449 80.7891 29.7087C80.7891 26.6725 78.3184 24.2111 75.2706 24.2111C72.2229 24.2111 69.7521 26.6725 69.7521 29.7087Z" fill="#FFFFFF"/>
</g>
</svg>`;

export default function MarziLogo({ width, height }) {
  return <SvgXml xml={MARZI_LOGO_XML} width={width} height={height} />;
}
