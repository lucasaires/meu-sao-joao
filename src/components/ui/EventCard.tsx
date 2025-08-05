import Image from 'next/image';
import Link from 'next/link';

interface EventCardProps {
  image: string;
  title: string;
  date: string;
  time: string;
  description: string;
  link?: string;
  location?: {
    lat: number;
    lng: number;
    name: string;
  };
  showOnMap?: () => void;
  isFree?: boolean;
}

export default function EventCard({ 
  image, 
  title, 
  date, 
  time, 
  description, 
  link, 
  location, 
  showOnMap,
  isFree = false
}: EventCardProps) {
  const CardContent = () => (
    <>
      <div className="h-48 relative">
        {/* <img
          src={image}
          alt={title}
          fill
          style={{ objectFit: 'cover' }}
        /> */}
        {isFree && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-md text-xs font-semibold">
            GRÁTIS
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold">{title}</h3>
          {isFree && (
            <span className="bg-green-500 rounded-full w-4 h-4 ml-2 mt-1"></span>
          )}
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-300 mb-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
            <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 4.5V8H10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{date} • {time}</span>
        </div>
        {location && (
          <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
              <path d="M8 8.5C9.10457 8.5 10 7.60457 10 6.5C10 5.39543 9.10457 4.5 8 4.5C6.89543 4.5 6 5.39543 6 6.5C6 7.60457 6.89543 8.5 8 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13 6.5C13 11 8 14.5 8 14.5C8 14.5 3 11 3 6.5C3 5.17392 3.52678 3.90215 4.46447 2.96447C5.40215 2.02678 6.67392 1.5 8 1.5C9.32608 1.5 10.5979 2.02678 11.5355 2.96447C12.4732 3.90215 13 5.17392 13 6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{location.name}</span>
            {showOnMap && (
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  showOnMap();
                }} 
                className="ml-2 text-blue-600 dark:text-blue-400 hover:underline text-xs"
              >
                Ver no mapa
              </button>
            )}
          </div>
        )}
        <p className="mb-4">{description}</p>
        {link && (
          <span className="text-sm font-medium hover:underline hover:underline-offset-4 inline-flex items-center gap-1">
            Mais detalhes
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        )}
      </div>
    </>
  );

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md ${isFree ? 'border-2 border-green-500' : ''}`}>
      {link ? (
        <Link href={link} className="block h-full hover:opacity-95 transition-opacity">
          <CardContent />
        </Link>
      ) : (
        <CardContent />
      )}
    </div>
  );
}