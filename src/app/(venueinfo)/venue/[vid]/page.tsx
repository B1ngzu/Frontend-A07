import Image from "next/image";

type VenueInfo = {
  venueName: string;
  imgSrc: string;
};

const venueMap = new Map<string, VenueInfo>([
  ['001', { venueName: 'The Bloom Pavilion', imgSrc: '/img/bloom.jpg' }],
  ['002', { venueName: 'Spark Space', imgSrc: '/img/sparkspace.jpg' }],
  ['003', { venueName: 'The Grand Table', imgSrc: '/img/grandtable.jpg' }],
]);

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>;
}) {
  const { vid } = await params;
  const venue = venueMap.get(vid);

  if (!venue) {
    return <main><p>Venue not found</p></main>;
  }

  return (
    <main className="flex flex-col items-center py-16">
      <h1 className="text-2xl font-bold mb-8">{venue.venueName}</h1>
      <Image
        src={venue.imgSrc}
        alt={venue.venueName}
        width={600}
        height={400}
        className="object-cover rounded-lg"
      />
    </main>
  );
}
