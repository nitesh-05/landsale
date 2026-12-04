import { savePlot } from './actions';
import { TYPES, UNITS, imgs } from '@/lib/site';

const Sel = ({ name, label, opts, v }) => (
  <div><label>{label}</label>
    <select name={name} defaultValue={v}>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
);

export default function PlotForm({ plot }) {
  const p = plot || { title: '', location: '', price: '', area: '', unit: 'katha', type: 'Residential', facing: '', road: '', status: 'Available', description: '' };
  return (
    <form action={savePlot} className="box">
      {plot && <input type="hidden" name="id" value={plot.id} />}
      <label>Title</label><input name="title" defaultValue={p.title} required placeholder="Residential Plot – Corner, 5 Katha" />
      <div className="two">
        <div><label>Location</label><input name="location" defaultValue={p.location} required /></div>
        <div><label>Price (₹)</label><input name="price" type="number" defaultValue={p.price} required /></div>
        <div><label>Area</label><input name="area" type="number" step="any" defaultValue={p.area} required /></div>
        <Sel name="unit" label="Unit" opts={UNITS} v={p.unit} />
        <Sel name="type" label="Type" opts={TYPES} v={p.type} />
        <Sel name="status" label="Status" opts={['Available', 'Reserved', 'Sold']} v={p.status} />
        <div><label>Facing</label><input name="facing" defaultValue={p.facing || ''} /></div>
        <div><label>Road width</label><input name="road" defaultValue={p.road || ''} /></div>
      </div>
      <label>Description</label><textarea name="description" rows={5} defaultValue={p.description} required />
      <label>Photos (max 8 total)</label>
      {plot && imgs(plot).map((i) => (
        <label key={i} className="keep"><img src={i} alt="" /><input type="checkbox" name="keep" value={i} defaultChecked style={{ width: 'auto' }} /> keep</label>
      ))}
      <input name="photos" type="file" accept="image/*" multiple />
      <div className="row"><button className="btn" type="submit">Save plot</button><a className="btn o" href="/admin">Cancel</a></div>
    </form>
  );
}
