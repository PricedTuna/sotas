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
	rating: StarRating;
	/** Opcional para reseñas anteriores; cada valor es de 0 a 5 estrellas. */
	ratings?: {
		originalTaste: StarRating;
		correctedTaste: StarRating;
		presentation: StarRating;
		service: StarRating;
	};
	description: string;
	location?: {
		address: string;
		lat: number;
		lon: number;
	};
}

export const reviews: Review[] = [
	{
		id: 'loncheria-el-comal',
		place: 'Lonchería El Comal',
		placeType: PlaceType.Restaurant,
		order: 'Torta de milanesa',
		rating: 5,
		description: 'La milanesa llegó crujiente y el pan tenía ese tostado ligero de la plancha. Me gustó que el aguacate y los chiles en vinagre equilibraran la torta sin quitarle protagonismo a la milanesa.',
	},
	{
		id: 'cocina-la-esquina',
		place: 'Cocina La Esquina',
		placeType: PlaceType.Restaurant,
		order: 'Sopa azteca',
		rating: 4,
		description: 'El caldo de jitomate tenía buen sabor y un toque ahumado. Las tiras de tortilla llegaron crujientes y el queso fresco contrastó bien con el chile.',
	},
	{
		id: 'tacos-el-anden',
		place: 'Tacos El Andén',
		placeType: PlaceType.Cenaduria,
		order: 'Tacos al pastor',
		rating: 5,
		description: 'La carne tenía bordes dorados y la piña aportaba justo el dulzor que necesitaba. Pediría otra orden con la salsa verde.',
	},
	{
		id: 'la-mesa-del-barrio',
		place: 'La Mesa del Barrio',
		placeType: PlaceType.Restaurant,
		order: 'Enchiladas verdes',
		rating: 4,
		description: 'La salsa de tomatillo estaba ácida y tenía un picor agradable. Las tortillas aguantaron bien la salsa y el pollo quedó jugoso.',
	},
	{
		id: 'antojitos-la-plaza',
		place: 'Antojitos La Plaza',
		placeType: PlaceType.Cenaduria,
		order: 'Gorditas de chicharrón',
		rating: 4,
		description: 'La masa estaba dorada por fuera y suave al centro. El chicharrón tenía buen sazón; me habría gustado un poco más de salsa.',
	},
	{
		id: 'fonda-las-palmas',
		place: 'Fonda Las Palmas',
		placeType: PlaceType.Restaurant,
		order: 'Chilaquiles rojos con huevo',
		rating: 3,
		description: 'La salsa roja tenía un sabor casero y el huevo llegó con la yema tierna. Los totopos se habían ablandado más de lo que me gusta.',
	},
	{
		id: 'birrieria-el-patio',
		place: 'Birriería El Patio',
		placeType: PlaceType.Restaurant,
		order: 'Quesabirrias con consomé',
		rating: 5,
		description: 'Las tortillas quedaron crujientes en la orilla y el queso se fundió bien con la carne. El consomé tenía suficiente cuerpo para mojar cada taco.',
	},
	{
		id: 'marisqueria-la-marea',
		place: 'Marisquería La Marea',
		placeType: PlaceType.Restaurant,
		order: 'Tostada de aguachile',
		rating: 4,
		description: 'El camarón sabía fresco y el pepino bajaba un poco el picor del chile. La tostada aguantó el jugo de limón hasta el último bocado.',
	},
	{
		id: 'cafe-la-ventana',
		place: 'Café La Ventana',
		placeType: PlaceType.Cafeteria,
		order: 'Concha de vainilla y café de olla',
		rating: 4,
		description: 'La concha tenía una cubierta quebradiza y una miga suave. El café tenía notas claras de canela, aunque para mi gusto estaba un poco dulce.',
	},
	{
		id: 'tamales-dona-luz',
		place: 'Tamales Doña Luz',
		placeType: PlaceType.Cenaduria,
		order: 'Tamal de rajas con queso',
		rating: 5,
		description: 'La masa se deshacía fácilmente y las rajas conservaban su sabor a chile asado. El queso le daba un toque cremoso sin opacar el relleno.',
	},
];
