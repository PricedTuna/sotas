interface Review {
	id: string;
	place: string;
	order: string;
	rating: number;

}

export const reviews: Review[] = [
	{
		id: 'loncheria-el-comal',
		place: 'Lonchería El Comal',
		order: 'Torta de milanesa',
		rating: 5,

	},
	{
		id: 'cocina-la-esquina',
		place: 'Cocina La Esquina',
		order: 'Sopa azteca',
		rating: 4,

	},
	{
		id: 'tacos-el-anden',
		place: 'Tacos El Andén',
		order: 'Tacos al pastor',
		rating: 5,

	},
	{
		id: 'la-mesa-del-barrio',
		place: 'La Mesa del Barrio',
		order: 'Enchiladas verdes',
		rating: 4,

	},
	{
		id: 'antojitos-la-plaza',
		place: 'Antojitos La Plaza',
		order: 'Gorditas de chicharrón',
		rating: 4,

	},
	{
		id: 'fonda-las-palmas',
		place: 'Fonda Las Palmas',
		order: 'Chilaquiles rojos con huevo',
		rating: 3,

	},
	{
		id: 'birrieria-el-patio',
		place: 'Birriería El Patio',
		order: 'Quesabirrias con consomé',
		rating: 5,

	},
	{
		id: 'marisqueria-la-marea',
		place: 'Marisquería La Marea',
		order: 'Tostada de aguachile',
		rating: 4,

	},
	{
		id: 'cafe-la-ventana',
		place: 'Café La Ventana',
		order: 'Concha de vainilla y café de olla',
		rating: 4,

	},
	{
		id: 'tamales-dona-luz',
		place: 'Tamales Doña Luz',
		order: 'Tamal de rajas con queso',
		rating: 5,

	},
];
