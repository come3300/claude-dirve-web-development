import { Metadata } from 'next';
import Script from 'next/script';
import { getMeta } from '@/app/_libs/microcms';
import LavaScripts from '@/app/_components/LavaScripts';
import './globals.css';
import './custom-styles.css';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMeta();
  if (!data) {
    return {};
  }

  return {
    metadataBase: new URL(process.env.BASE_URL || 'http://localhost:3000'),
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.ogTitle,
      description: data.ogDescription,
      images: [data.ogImage?.url || ''],
    },
    alternates: {
      canonical: data.canonical,
    },
  };
}

type Props = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
  return (
    <html lang="ja">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
        <link rel="stylesheet" href="/lava-assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/lava-assets/css/font-awesome.css" />
        <link rel="stylesheet" href="/lava-assets/css/templatemo-lava.css" />
        <link rel="stylesheet" href="/lava-assets/css/owl-carousel.css" />
      </head>
      <body suppressHydrationWarning>
        <div id="preloader">
          <div className="jumper">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        {children}

        <LavaScripts />

        <Script
          type="text/javascript"
          id="hs-script-loader"
          async
          defer
          src={`//js.hs-scripts.com/${process.env.HUBSPOT_PORTAL_ID}.js`}
        />
      </body>
    </html>
  );
}
