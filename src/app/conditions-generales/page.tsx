import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Conditions générales – Terms of Service - ScorpionX',
  description: 'Terms of Service of ScorpionX: prices, delivery, returns, payment and more.',
};

type Section = { title: string; paragraphs: string[] };

const intro = [
  'In using this website or placing an order, you are deemed to have read and agreed to the following terms and conditions.',
  'The following terminology applies to these Terms and Conditions: “Customer”, “You” and “Your” refers to the person accessing this website and accepting the Company’s terms and conditions. “The Company”, “We” and “Us” refers to ScorpionX. “Party” or “Parties” refers to both the Customer and the Company, or either of them. These terms apply to the products and services offered by our store.',
];

const sections: Section[] = [
  {
    title: 'Use of this website',
    paragraphs: [
      'The content of the pages of this website is for your general information and use only. It is subject to change without notice. We do our best to keep the information and materials on this website accurate and up to date. You are responsible for checking that the products and information meet your requirements.',
      'This website contains material which is owned by or licensed to us, including its design, layout, appearance and graphics. Reproduction is prohibited without permission. Unauthorised use of this website may give rise to a claim for damages and/or may constitute an offence.',
      'From time to time, this website may include links to other websites for your convenience. These links do not signify that we endorse those websites, and we have no responsibility for their content.',
    ],
  },
  {
    title: '1. Prices',
    paragraphs: [
      'All prices are displayed in Moroccan dirhams (MAD / DH). Product prices include delivery fees. Prices may be changed where necessary; however, the price confirmed for an order will be the price communicated to the customer when the order is confirmed.',
    ],
  },
  {
    title: '2. Delivery',
    paragraphs: [
      'Orders are normally delivered within 24 to 72 hours after order confirmation. Delivery times are estimates and may be affected by circumstances beyond our control. If your order is delayed, please contact us as soon as possible so that we can check its status. Orders are delivered to the address provided by the customer.',
    ],
  },
  {
    title: '3. Cancellation and Returns',
    paragraphs: [
      'If you notice an issue with your order, including an incorrect size or a problem with the condition of the product, please contact us within 24 hours of receiving the order so that we can review the issue and arrange an appropriate solution. Any exchange must be arranged with our customer service team before the item is sent back.',
      'If the customer requests an exchange because the selected size is not suitable, the customer is responsible for the delivery costs of the exchange. If the product is defective or the error is attributable to our store, our store will cover the delivery costs related to the exchange.',
    ],
  },
  {
    title: '4. Ownership',
    paragraphs: [
      'Ownership and title of goods shall not pass to the buyer until all sums owing in respect of the goods have been paid.',
    ],
  },
  {
    title: '5. Risk',
    paragraphs: ['Risk shall pass to the buyer on delivery to the address stated on the order.'],
  },
  {
    title: '6. Loss or Damage',
    paragraphs: [
      'Any loss or damage noticed on receipt should be reported to the Company as soon as possible, preferably within 24 hours of delivery, so that the matter can be reviewed. Please provide details and, where possible, photographs of the issue.',
    ],
  },
  {
    title: '7. Design and Specification',
    paragraphs: [
      'The design and specification of products may be subject to alteration without notice. It is the customer’s responsibility to check the product details and selected size before confirming the order. We make every reasonable effort to confirm the selected size with the customer before dispatch.',
    ],
  },
  {
    title: '8. Privacy Statement',
    paragraphs: [
      'We are committed to protecting your privacy. Customer information is used only as necessary to process orders, arrange delivery and provide customer service. We take reasonable steps to protect the information provided to us.',
    ],
  },
  {
    title: '9. Artwork',
    paragraphs: [
      'Where a product involves artwork, printing or embroidery, the artwork must be approved by the customer before production. Any requested changes after approval may incur additional costs. The customer is responsible for checking and approving the submitted artwork.',
    ],
  },
  {
    title: '10. Warranty and Guarantee',
    paragraphs: [
      'Any warranty or guarantee applicable to a product will be communicated to the customer where relevant. This section does not affect the customer’s rights in relation to products that are defective or not as described.',
    ],
  },
  {
    title: '11. Availability',
    paragraphs: [
      'Product availability may change from time to time. We will inform the customer if an ordered product is unavailable and, where applicable, discuss the available options.',
    ],
  },
  {
    title: '12. Login Account',
    paragraphs: [
      'If you create an account, you are responsible for providing accurate information and keeping your login details confidential. You should inform us promptly if you suspect that your account has been accessed without authorisation.',
    ],
  },
  {
    title: '13. Online Payments',
    paragraphs: [
      'Payment for orders is made in cash upon delivery (Cash on Delivery). The customer is expected to pay the amount confirmed for the order when it is delivered.',
    ],
  },
  {
    title: '14. Links to this Website',
    paragraphs: [
      'You may not create a link to any page of this website in a way that misrepresents our store or suggests an association without our prior permission.',
    ],
  },
  {
    title: '15. Purchase and Delivery',
    paragraphs: [
      'Orders are processed after confirmation with the customer. Where more than one product is ordered, items may be delivered together or separately depending on availability and delivery arrangements. The delivery price remains included in the displayed product prices.',
    ],
  },
];

export default function ConditionsGeneralesPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">Conditions générales et politiques</span>
      </nav>

      <article className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
          <p className="mt-2 text-gray-500">ScorpionX – Online Store, Morocco</p>
        </header>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          {intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Contact</h2>
          <div className="space-y-2 text-gray-700">
            <p>
              WhatsApp:{' '}
              <a
                href="https://wa.me/212617603374"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-900 underline underline-offset-4"
              >
                +212 617 603 374
              </a>
            </p>
            <p>
              Instagram:{' '}
              <a
                href="https://www.instagram.com/scorpionx.ma/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-900 underline underline-offset-4"
              >
                @scorpionx.ma
              </a>
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
