import { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';

export default function ItemForm({ type, record, onClose }) {

  const { categories, save } = useShop();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(record.image_url);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview(record.image_url);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);

  }, [file, record.image_url]);

  async function submit(e) {
    e.preventDefault();

    if (saving) return;

    const form = e.currentTarget;
    

    setSaving(true);

    try {
      const success = await save(type, form, record.id);

      if (success) {
        onClose();
      }

    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="overlay">
      <form className="panel" onSubmit={submit}>

        <h2>
          {record.id ? 'Edit' : 'Add'}{' '}
          {type === 'products' ? 'product' : 'category'}
        </h2>

        <label>
          Name
          <input name="name" defaultValue={record.name} required />
        </label>

        {type === 'products' && <>
          <label>
            Category
            <select
              name="category_id"
              defaultValue={record.category_id ?? ''}
              required
            >
              <option value="" disabled>Select category</option>

              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Price
            <input name="price" type="number" step="0.01"
              min="0" defaultValue={record.price} required />
          </label>

          <label>
            Stock
            <input name="stock" type="number" min="0"
              step="1" defaultValue={record.stock} required />
          </label>

          <label>
            Description
            <textarea name="description"
              defaultValue={record.description} />
          </label>
        </>}

        <label>
          Image
          <input
            name="image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setFile(e.target.files[0] ?? null)}
          />
        </label>

        {preview && (
          <img className="preview" src={preview} alt="Selected" />
        )}

        <div className="row">

          <button
            type="submit"
            className="primary"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save'}
          </button>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

        </div>
      </form>
    </div>
  );
}