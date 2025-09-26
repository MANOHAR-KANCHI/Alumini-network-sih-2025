import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapPage() {
	const center = [12.9716, 77.5946];
	return (
		<div className="p-6">
			<h1 className="text-2xl font-semibold mb-4">Alumni Map</h1>
			<div className="h-[500px]">
				<MapContainer center={center} zoom={5} style={{ height: '500px', width: '100%' }}>
					<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
					<Marker position={center}>
						<Popup>Example Alumni Location</Popup>
					</Marker>
				</MapContainer>
			</div>
		</div>
	);
}
