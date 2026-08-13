import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Pencil, Plus, Trash2, Users } from 'lucide-react';
import ConfirmDialog from '../common/ConfirmDialog.jsx';
import { useProfileContext } from '../../context/ProfileContext.jsx';

export default function ProfileSwitcher() {
  const { profiles, activeProfileId, addProfile, renameProfile, deleteProfile, switchProfile } =
    useProfileContext();
  const [open, setOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  const handleAdd = () => {
    const name = newName.trim();
    if (!name) return;
    addProfile(name);
    setNewName('');
  };

  const startRename = (profile) => {
    setEditingId(profile.id);
    setEditingName(profile.name);
  };

  const commitRename = () => {
    if (editingId) renameProfile(editingId, editingName);
    setEditingId(null);
  };

  return (
    <div className="profile-switcher" ref={rootRef}>
      <button type="button" className="profile-switcher__trigger" onClick={() => setOpen((o) => !o)}>
        <Users size={15} />
        {activeProfile?.name ?? 'Profile'}
        <ChevronDown
          size={14}
          className={`expandable__chevron${open ? ' expandable__chevron--open' : ''}`}
        />
      </button>

      {open && (
        <div className="profile-switcher__panel">
          {profiles.map((profile) => (
            <div key={profile.id} className="profile-row">
              {editingId === profile.id ? (
                <input
                  className="input input--compact profile-row__edit"
                  value={editingName}
                  autoFocus
                  onChange={(e) => setEditingName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && commitRename()}
                  onBlur={commitRename}
                />
              ) : (
                <button
                  type="button"
                  className={`profile-row__name${profile.id === activeProfileId ? ' profile-row__name--active' : ''}`}
                  onClick={() => {
                    switchProfile(profile.id);
                    setOpen(false);
                  }}
                >
                  {profile.id === activeProfileId && <Check size={14} />}
                  {profile.name}
                </button>
              )}
              <div className="profile-row__actions">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Rename ${profile.name}`}
                  onClick={() => startRename(profile)}
                >
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Delete ${profile.name}`}
                  disabled={profiles.length <= 1}
                  onClick={() => setDeleteTarget(profile)}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}

          <div className="profile-add">
            <input
              className="input input--compact"
              placeholder="New profile name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
            <button type="button" className="icon-btn" aria-label="Add profile" onClick={handleAdd}>
              <Plus size={14} />
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title={`Delete "${deleteTarget?.name}"?`}
        body="This will permanently delete this profile and all of its BMI history and goal. This can't be undone."
        confirmLabel="Delete Profile"
        onConfirm={() => {
          deleteProfile(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
