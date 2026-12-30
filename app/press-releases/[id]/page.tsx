import { notFound } from 'next/navigation';
import PageBanner from '@/app/components/layout/PageBanner';
import { API_URL, PressRelease } from '@/lib/api';

export default async function PressReleasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Await the params due to Next.js 15+ requirements
  const { id } = await params;

  // Fetch from the backend API with error handling
  let item: PressRelease | null = null;
  try {
    const res = await fetch(`${API_URL}/api/press-releases/${id}`, { cache: 'no-store' });
    if (res.ok) {
      item = await res.json();
    }
  } catch (error) {
    console.error('Failed to fetch press release by ID:', error);
  }

  // Fallback if backend is empty or unreachable
  let title = item?.title;
  let content = item?.content;
  let date = item ? new Date(item.date) : undefined;

  if (!item) {
    if (id === 'dhl-doubles-saf-india') {
      title = 'DHL Express doubles SAF offtake agreement with SAF One, securing 500,000 metric tons from India';
      content = [
        'Expanded ten-year agreement provides for 50,000 metric tons of unblended SAF annually from SAF One’s planned Kakinada facility in Andhra Pradesh, India.',
        'Total contracted volume doubles from 250,000 to 500,000 metric tons, with expected lifecycle GHG emission reductions of approximately 1.6 million metric tons CO₂e.',
        'The agreement strengthens India’s emerging position in the global SAF value chain while supporting DHL Express’ long-term sustainable aviation fuel sourcing strategy.',
        'Long-term offtake commitment supports DHL Express’ strategy to secure SAF supplies for its international aviation network.',
        'Kakinada/Dubai/Bonn, December 22, 2026: DHL Express, the world’s leading international express logistics provider, and Dubai-based sustainable aviation fuel (SAF) company SAF One have expanded their long-term offtake agreement, doubling the contracted volume to 500,000 metric tons over ten years. The entire volume will be sourced from SAF One’s planned production facility in Kakinada, Andhra Pradesh, India, for which Tata Projects Limited has been selected as the Engineering, Procurement and Construction (EPC) partner.',
        'Under the amended agreement, DHL Express will offtake 50,000 metric tons of unblended (neat) SAF annually, marking a significant step towards integrating India-produced sustainable aviation fuel into its international supply network. The development of the Kakinada facility brings together SAF One’s vision for sustainable fuel production, DHL Express’ long-term offtake commitment and Tata Projects’ engineering and project execution capabilities.',
        'Tata Projects has worked with SAF One for more than two years, from early project planning through engineering design. As the selected Engineering, Procurement and Construction (EPC) partner, it will coordinate engineering, integrate the licensed processing technologies and oversee construction of the planned Kakinada facility.',
        'The Kakinada facility is planned to use the Hydro-processed Esters and Fatty Acids (HEFA) process to convert sustainably sourced waste oils and fats into aviation fuel. Strategically located on India’s east coast, Kakinada offers access to port infrastructure and international shipping routes, facilitating the movement of SAF to overseas markets. SAF One has indicated that deliveries from the facility are targeted to begin in 2029. The project represents an important opportunity to strengthen India’s participation in the emerging global SAF supply chain, supported by domestic engineering and project delivery capabilities.',
        'The expanded agreement follows the initial commitment signed in February 2026 and announced in March, which covered 25,000 metric tons annually. Under the revised arrangement, DHL Express and SAF One have agreed to source the full expanded volume from Kakinada. DHL Express retains the flexibility to request delivery to locations of its choice, potentially including destinations in Europe or Asia.',
        '“India is an important addition to our global SAF sourcing network, and this expanded agreement with SAF One strengthens our ability to secure the volumes we need for the future,” said Travis Cobb, EVP Global Network Operations & Aviation at DHL Express. “Doubling our commitment to 500,000 metric tons is a clear signal of our long-term approach. By connecting new production capacity in India with demand across our international network, we are helping advance the availability of lower-emission aviation fuel for our operations and customers.”',
        '“We look forward to deliver SAF to DHL Express under this long term agreement and help our customer achieve their decarbonization goals. The doubling of the offtake volumes from the Kakinada project, with its deepwater port and established industrial base, is a recognition of the support we have received from all our stakeholders including the Government of Andhra Pradesh. Along with our EPC partner Tata Projects Limited, we are looking forward to commencement of construction following a fruitful partnership over the last few years, and establishing India as a SAF supply hub”, said Deepak Munganahalli, Co-founder and CEO of SAF One.',
        'Rajiv Menon, President & Chief Growth & Strategy Officer, Tata Projects Limited, said: “Developing Sustainable Aviation Fuel infrastructure requires the seamless integration of proven process technologies, engineering and project execution. As EPC partner, Tata Projects brings these elements together through an integrated project delivery approach, providing the coordination and execution capabilities required to translate complex, multi-licensor technology configurations into operating facilities. Our partnership with SAF One, shaped over two years of close collaboration, reflects a shared ambition to develop scalable SAF infrastructure, and the Kakinada project is an important step in advancing Tata Projects’ role in the emerging global SAF value chain.”',
        '“The Government of Andhra Pradesh is committed to attracting investment, creating jobs and supporting balanced regional growth. The SAF One project will strengthen the industrial ecosystem around Kakinada and help develop the Godavari region as a hub for green energy and advanced manufacturing,” said Dr. N Yuvaraj, Secretary to the Government, Industries and Commerce Department, Government of Andhra Pradesh.',
        'The total contracted volume is expected to deliver lifecycle greenhouse gas (GHG) emission reductions of approximately 1.6 million metric tons CO₂e. The expanded partnership supports DHL’s aim to increase the use of sustainable aviation fuels to 30 percent by 2030 and highlights the importance of long-term offtake commitments, technology partnerships and project execution capabilities in accelerating the development of new SAF production infrastructure.',
        'DHL Express continues to work with SAF producers across regions to secure access to sustainable fuels for its global aviation network. Through its GoGreen Plus service, DHL Express also enables customers to address transport-related Scope 3 emissions using SAF and a book-and-claim approach, including where SAF is not physically used on the individual shipment route.',
      ].join('\n\n');
      date = new Date('2026-12-22T00:00:00Z');
    } else if (id === 'saf-one-kakinada-announcement') {
      title = 'SAF One announces sustainable aviation fuel (“SAF”) project in Kakinada, India';
      content = [
        'SAF One announces its SAF project in Kakinada using the Hydroprocessed Esters and Fatty Acids (“HEFA”) pathway. The Kakinada plant will convert sustainably sourced waste oils and fats into SAF, with construction due to start in the coming months and deliveries beginning in 2029.',
        'SAF One will deliver on its previously announced long-term offtake agreement with Trafigura, a global leader in the commodities industry, from the plant in Kakinada, Andhra Pradesh, India.',
        'SAF One plans to build compact and modular plants through incremental scale-up, lowering development risk and increasing certainty on delivery and performance. The coastal location of Kakinada has enabled execution of this plan with the presence of deep-water port facilities, bulk liquid storage and an established industrial base, and access to Bay of Bengal shipping lanes serving global markets where SAF demand is being shaped by blending mandates and voluntary demand.',
        'Deepak Munganahalli, Co-Founder and CEO of SAF One, commented: “Kakinada gives us the right location and the right model to deliver SAF at scale, starting with a compact, modular plant. With construction due to start in the coming months, we are moving this project into delivery, including under our existing long-term offtake agreement with Trafigura. It has been an incredible journey of collaboration with Trafigura, built on trust and shared ambition from the beginning, and we are proud to be serving them as our customer.”',
        'Jason Breslaw, Head of Low Carbon Fuels Business Development at Trafigura, commented: “SAF One’s Kakinada project is an important step toward building a reliable supply of sustainable aviation fuel. Our offtake agreement with SAF One helps our customers respond to growing demand for lower carbon aviation fuel, driven by both blending mandates and voluntary commitments. Kakinada is well positioned as a source of supply, with India’s established industrial base and access to global shipping lanes. We look forward to continuing our work with SAF One as the project moves into construction.”',
        'About SAF One',
        'SAF One Energy Management Limited develops and delivers sustainable aviation fuel to the global aviation industry. It was co-founded by Novus Aviation Capital Limited, which brings nearly 30 years of experience investing in and managing commercial aviation assets, and Sencirc Holding Limited, which brings decades of energy industry experience in developing, building and operating waste-to-value assets.',
        'Visit http://saf-one.co',
        'About Trafigura',
        'Trafigura provides critical resources to the world. Founded over 30 years ago and owned by its employees, the Group is at the heart of global supply, using its deep understanding of commodity markets to make supply chains more efficient, secure and sustainable.',
        'Working across a global network, the Group deploys infrastructure, logistics, financing and market expertise to move energy and commodities from where they are produced to where they are needed. By connecting producers and consumers, we bring resilience and trust to complex supply chains. The business supplies the energy and commodities the world needs today, including oil and petroleum products, metals and minerals, gas and power, while investing in lower-carbon solutions for the future.',
        'The Trafigura Group also comprises industrial assets and operating businesses including multi-metals producer Nyrstar, fuel storage and distribution company Puma Energy, fuel supplier and distributor Greenergy, and the Impala Terminals joint venture. The Group employs approximately 14,500 people, of which more than 1,400 are shareholders, and operates in over 150 countries.',
      ].join('\n\n');
      date = new Date('2026-11-09T00:00:00Z');
    } else if (id === 'saf-one-trafigura-offtake') {
      title = 'SAF One signs long-term offtake agreement with Trafigura for Sustainable Aviation Fuel';
      content = [
        'SAF One has signed a binding long-term offtake agreement with Trafigura, a global leader in the commodities industry, to purchase sustainable aviation fuel (“SAF”) from SAF One’s Bahrain facility, with first deliveries targeted in 2028.',
        'SAF One’s Bahrain facility will use the Hydroprocessed Esters and Fatty Acids (“HEFA”) technology pathway to convert sustainably-sourced waste oils and fats like used cooking oil into SAF. The facility is targeting final investment decision and start-of-construction over next several months. The HEFA-based SAF delivers substantial lifecycle greenhouse gas reductions relative to conventional fossil jet fuel and is aligned with the increasing adoption of blending mandates across the EU, the UK, and other key markets.',
        'SAF One’s platform model, built around compact, modular capacity, enables project de-risking and efficient replication across sites. By leveraging proven technologies, established feedstock supply chains and experienced EPC partners, the company aims to reduce development risk, accelerating scale-up with greater certainty on delivery and performance.',
        'Deepak Munganahalli, Co-Founder and CEO of SAF One, commented: “We are excited about this strategic collaboration with Trafigura. As SAF One continue to scale, we look forward to discussing future opportunities with Trafigura to supply from the pipeline of SAF One projects, and advance into-plane deliveries across Europe, the UK and Africa”',
        'Jason Breslaw, Head of Low Carbon Fuels Business Development at Trafigura, commented: “We are pleased to have signed this agreement with SAF One, further diversifying and strengthening our supply of low-carbon fuels. SAF One’s technology pathway offers a proven and scalable source of SAF supply, supporting our aviation customers to meet regulatory mandates.”',
        'About SAF One',
        'About SAF One Energy Management SAF One Energy Management Limited is a platform focused on delivering sustainable aviation fuels (SAF) to the global aviation industry. SAF One is co-founded by Novus Aviation Capital Limited (NACL) and Sencirc Holding Limited (SHL). To this partnership, Novus brings nearly 30 years of experience in investing and managing commercial aviation assets in the aviation industry. Sencirc brings decades of experience in the energy industry with domain expertise in developing, building, and managing waste to value assets.',
        'Visit http://saf-one.co',
        'About Trafigura',
        'Trafigura is a leading commodities group, owned by its employees and founded over 30 years ago. At the heart of global supply, Trafigura connects vital resources to power and build the world. We deploy infrastructure, market expertise and our worldwide logistics network to move oil and petroleum products, metals and minerals, gas and power from where they are produced to where they are needed, forming strong relationships that make supply chains more efficient, secure and sustainable. We invest in renewable energy projects and technologies to facilitate the transition to a low-carbon economy, including through MorGen Energy and joint venture Nala Renewables.',
        'The Trafigura Group also comprises industrial assets and operating businesses including multi-metals producer Nyrstar, fuel storage and distribution company Puma Energy, the Impala Terminals joint venture and Greenergy, supplier and distributor of transportation fuels and biofuels. The Group employs approximately 14,500 people, of which over 1,400 are shareholders, and operates in over 150 countries.',
      ].join('\n\n');
      date = new Date('2026-05-20T00:00:00Z');
    } else if (id === 'dhl-saf-agreement') {
      title = 'DHL Express signs Bahrain SAF offtake-agreement with SAF One';
      content = 'First SAF offtake agreement for DHL Express in the Middle East, securing long term supply from SAF One\'s Bahrain plant.\n\nDHL Express, the world\'s leading international express logistics provider, today announced the signing of a landmark offtake agreement, bringing the first sustainable aviation fuel (SAF) production facility in the Middle East into DHL\'s global SAF supply network.';
      date = new Date('2026-05-12T00:00:00Z');
    } else if (id === 'tata-projects-saf') {
      title = 'Tata Projects Selected as EPC Partner for SAF One\'s Sustainable Aviation Fuel Project';
      content = 'Tata Projects has been selected as the Engineering, Procurement, and Construction (EPC) partner for SAF One\'s pioneering Sustainable Aviation Fuel project.\n\nThis marks a significant milestone in developing renewable fuels capacity in the region.';
      date = new Date('2026-01-20T00:00:00Z');
    } else if (id === 'saffa-invests') {
      title = 'SAFFA Invests up to $30 Million in SAF One Project Starting Construction in 2026';
      content = 'SAFFA announces a strategic investment of up to $30 million to accelerate the construction of SAF One\'s flagship sustainable aviation fuel facility.\n\nConstruction is set to begin in early 2026, delivering crucial clean energy infrastructure.';
      date = new Date('2026-01-15T00:00:00Z');
    } else {
      notFound();
    }
  }

  // Split description by newlines to render as separate paragraphs
  const paragraphs = content?.split('\n').filter((p: string) => p.trim() !== '') || [];

  return (
    <div className="bg-white min-h-screen">
      <PageBanner />

      <main className="max-w-[1000px] mx-auto px-6 py-16">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-[#69c445] text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight mb-4">
            {title}
          </h1>
          {date && (
            <p className="text-gray-400 font-medium">
              {date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
            </p>
          )}
        </div>

        {/* Content Section */}
        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          {paragraphs.map((paragraph: string, idx: number) => (
            <p key={idx} className="leading-relaxed text-[15px] md:text-[16px] text-[#1f3f49]/80">
              {paragraph}
            </p>
          ))}
        </div>
      </main>
    </div>
  );
}
