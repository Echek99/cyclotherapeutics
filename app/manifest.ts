import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Cyclo Therapeutics',
        short_name: 'Cyclo',
        description: 'Restoring Cellular Balance',
        start_url: '/',
        display: 'standalone',
        background_color: '#0a192f', // cyclo-navy
        theme_color: '#39d4c4',      // cyclo-teal
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    };
}
