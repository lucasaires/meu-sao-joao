'use client';

import { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import EventCard from '@/components/ui/EventCard';
import EventMap from '@/components/ui/EventMap';

// Simulação de dados de eventos com coordenadas
const events = [
	{
		id: 1,
		image: 'https://via.placeholder.com/400x300?text=Show+de+Forro',
		title: 'Show de Luiz Gonzaga Jr.',
		date: '24 de Junho',
		time: '21:00',
		description:
			'Um dos maiores nomes do forró atual, trazendo o melhor do ritmo tradicional.',
		link: '/evento/luiz-gonzaga-jr',
		location: {
			lat: -7.2237396,
			lng: -35.8901559,
			name: 'Palco Principal',
		},
	},
	{
		id: 2,
		image: 'https://via.placeholder.com/400x300?text=Quadrilha',
		title: 'Quadrilha Raízes',
		date: '25 de Junho',
		time: '19:30',
		description:
			'A premiada quadrilha traz um espetáculo de dança, cores e tradição junina.',
		link: '/evento/quadrilha-raizes',
		location: {
			lat: -7.3057071,
			lng: -35.7904991,
			name: 'Espaço Quadrilhas',
		},
	},
	{
		id: 3,
		image: 'https://via.placeholder.com/400x300?text=Show+de+Baiao',
		title: 'Maria das Flores',
		date: '26 de Junho',
		time: '20:00',
		description:
			'A rainha do baião que conquista públicos de todas as idades.',
		link: '/evento/maria-das-flores',
		location: {
			lat: -7.2237396,
			lng: -35.8901559,
			name: 'Palco Principal',
		},
	},
	{
		id: 4,
		image: 'https://via.placeholder.com/400x300?text=Concurso+de+Comidas',
		title: 'Concurso de Comidas Típicas',
		date: '24 de Junho',
		time: '16:00',
		description:
			'Vote no melhor prato típico junino preparado pelos participantes locais.',
		link: '/evento/concurso-comidas',
		location: {
			lat: -7.2237396,
			lng: -35.8901559,
			name: 'Praça de Alimentação',
		},
		isFree: true,
	},
	{
		id: 5,
		image: 'https://via.placeholder.com/400x300?text=Festival+de+Quadrilhas',
		title: 'Festival de Quadrilhas',
		date: '25 de Junho',
		time: '14:00',
		description:
			'Competição entre as melhores quadrilhas juninas da região.',
		link: '/evento/festival-quadrilhas',
		location: {
			lat: -7.2237396,
			lng: -35.8901559,
			name: 'Espaço Quadrilhas',
		},
		isFree: true,
	},
	{
		id: 6,
		image: 'https://via.placeholder.com/400x300?text=Oficina+de+Danca',
		title: 'Oficina de Dança',
		date: '26 de Junho',
		time: '10:00',
		description:
			'Aprenda os passos tradicionais das danças juninas com professores especializados.',
		link: '/evento/oficina-danca',
		location: {
			lat: -7.2237396,
			lng: -35.8901559,
			name: 'Área de Oficinas',
		},
		isFree: true,
	},
];

export default function Programacao() {
	const [selectedDay, setSelectedDay] = useState('24 de Junho');
	const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

	const filteredEvents = events.filter((event) => event.date === selectedDay);

	// Preparar dados para o mapa
	const mapEvents = events.map((event) => ({
		id: event.id,
		title: event.title,
		date: event.date,
		time: event.time,
		name: event.location?.name || '',
		lat: event.location?.lat || 0,
		lng: event.location?.lng || 0,
	}));

	return (
		<MainLayout>
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-12">
					<h1 className="text-4xl md:text-5xl font-bold mb-4">
						Programação Completa
					</h1>
					<p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
						Confira todas as atrações e atividades do nosso festival junino.
						Planeje sua visita e não perca nenhum momento!
					</p>
				</div>

				{/* Mapa dos eventos */}
				<div className="mb-12">
					<h2 className="text-2xl font-bold mb-4">Mapa do Evento</h2>
					<EventMap
						events={mapEvents}
						selectedEventId={selectedEventId}
						height="400px"
						onEventSelected={(id) => setSelectedEventId(id)}
					/>
					<div className="mt-2 text-sm text-gray-600">
						Clique nos marcadores para ver detalhes das atrações ou selecione uma
						atração abaixo para localizá-la no mapa.
					</div>
				</div>

				{/* Tabs para diferentes dias */}
				<div className="flex justify-center mb-10">
					<div className="inline-flex rounded-md shadow-sm" role="group">
						<button
							type="button"
							className={`px-5 py-2 text-sm font-medium ${
								selectedDay === '24 de Junho'
									? 'bg-foreground text-background'
									: 'bg-gray-100 dark:bg-gray-800'
							} rounded-l-lg`}
							onClick={() => setSelectedDay('24 de Junho')}
						>
							24 de Junho
						</button>
						<button
							type="button"
							className={`px-5 py-2 text-sm font-medium ${
								selectedDay === '25 de Junho'
									? 'bg-foreground text-background'
									: 'bg-gray-100 dark:bg-gray-800'
							}`}
							onClick={() => setSelectedDay('25 de Junho')}
						>
							25 de Junho
						</button>
						<button
							type="button"
							className={`px-5 py-2 text-sm font-medium ${
								selectedDay === '26 de Junho'
									? 'bg-foreground text-background'
									: 'bg-gray-100 dark:bg-gray-800'
							} rounded-r-lg`}
							onClick={() => setSelectedDay('26 de Junho')}
						>
							26 de Junho
						</button>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
					{filteredEvents.map((event) => (
						<EventCard
							key={event.id}
							image={event.image}
							title={event.title}
							date={event.date}
							time={event.time}
							description={event.description}
							link={event.link}
							location={event.location}
							showOnMap={() => setSelectedEventId(event.id)}
							isFree={event.isFree}
						/>
					))}
				</div>

				{filteredEvents.length === 0 && (
					<div className="text-center py-10">
						<p className="text-xl text-gray-600">
							Nenhum evento encontrado para esta data.
						</p>
					</div>
				)}

				{/* Legenda de eventos gratuitos */}
				<div className="bg-green-50 dark:bg-green-900 rounded-lg p-4 mb-8">
					<div className="flex items-center">
						<span className="bg-green-500 rounded-full w-4 h-4 mr-2"></span>
						<p className="text-sm">
							Eventos marcados com este símbolo são gratuitos!
						</p>
					</div>
				</div>

				{/* Informações adicionais */}
				<div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 mb-12">
					<h2 className="text-2xl font-bold mb-4">Informações Importantes</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div>
							<h3 className="text-lg font-semibold mb-2">Horários</h3>
							<p>
								O parque abre às 10h e fecha às 23h todos os dias do evento.
							</p>
						</div>
						<div>
							<h3 className="text-lg font-semibold mb-2">Ingressos</h3>
							<p>
								Adquira seus ingressos com antecedência através do nosso site ou
								nos pontos autorizados de venda.
							</p>
						</div>
						<div>
							<h3 className="text-lg font-semibold mb-2">Acessibilidade</h3>
							<p>
								O evento é acessível para pessoas com deficiência e oferece
								estruturas adaptadas.
							</p>
						</div>
					</div>
				</div>
			</div>
		</MainLayout>
	);
}