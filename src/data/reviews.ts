export enum PlaceType {
	Restaurant = 'restaurant',
	Cenaduria = 'cenaduria',
	Cafeteria = 'cafeteria',
}

export const placeTypeLabels: Record<PlaceType, string> = {
	[PlaceType.Restaurant]: 'Restaurante',
	[PlaceType.Cenaduria]: 'Cenaduría',
	[PlaceType.Cafeteria]: 'Cafetería',
};

type StarRating = 0 | 1 | 2 | 3 | 4 | 5;

interface Review {
	id: string;
	place: string;
	placeType: PlaceType;
	order: string;
	/** Calificación general, independiente de las calificaciones por categoría. */
	rating: number;
	/** Opcional para reseñas anteriores; cada valor es de 0 a 5 estrellas. */
	ratings?: {
		originalTaste: number;
		correctedTaste: number;
		presentation: number;
		service: number;
	};
	description: string;
	location?: {
	address: string;
	mapUrl?: string;
		lat: number;
		lon: number;
	};
}

export const reviews: Review[] = [
	{
		id: 'brulee',
		place: 'Brulée',
		placeType: PlaceType.Cafeteria,
		order: 'Simbionte negro',
		rating: 4.5,
		ratings: {
			originalTaste: 5,
			correctedTaste: 5,
			presentation: 4.5,
			service: 4,
		},
		description: 'Bebida sin cafeína, con base de coco y carbón activado. El lugar es bonito, con buena música y muy buen ambiente. La bebida está rica y me gusta mucho su textura. Los cafés usan grano de calidad y es muy cómodo para quedarse toda la noche.',
		location: {
			address: 'Brulée Café',
			lat: 25.7965333,
			lon: -109.0079939,
			mapUrl: 'https://www.google.com/maps/place/Brul%C3%A9e+cafe/@25.7965381,-109.0105688,17z/data=!3m1!4b1!4m6!3m5!1s0x86ba2536c00220bf:0x79dcf0cd5f364b36!8m2!3d25.7965333!4d-109.0079939!16s%2Fg%2F11s5f_02vr?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D',
		},
	},
];
