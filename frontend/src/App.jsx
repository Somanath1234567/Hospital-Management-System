import { useEffect, useState } from 'react'
import {
  getPatients,
  createPatient,
  updatePatient,
  deletePatient,
} from './services/patientService'

const emptyForm = {
  fullName: '',
  dateOfBirth: '',
  gender: '',
  phone: '',
  email: '',
  address: '',
  bloodGroup: '',
  allergies: '',
}

export default function App() {
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadPatients() {
    try {
      setError('')
      const data = await getPatients()
      setPatients(data)
    } catch (err) {
      setError(`${err.message}. Check that Spring Boot is running and MySQL is connected.`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPatients()
  }, [])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    try {
      const payload = {
        ...form,
        dateOfBirth: form.dateOfBirth || null,
      }

      if (editingId) {
        await updatePatient(editingId, payload)
        setMessage('Patient updated successfully.')
      } else {
        await createPatient(payload)
        setMessage('Patient registered successfully.')
      }

      setForm(emptyForm)
      setEditingId(null)
      await loadPatients()
    } catch (err) {
      setError(err.message)
    }
  }

  function startEdit(patient) {
    setEditingId(patient.id)
    setForm({
      fullName: patient.fullName || '',
      dateOfBirth: patient.dateOfBirth || '',
      gender: patient.gender || '',
      phone: patient.phone || '',
      email: patient.email || '',
      address: patient.address || '',
      bloodGroup: patient.bloodGroup || '',
      allergies: patient.allergies || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this patient?')) return

    try {
      setError('')
      setMessage('')
      await deletePatient(id)
      setMessage('Patient deleted successfully.')
      await loadPatients()
    } catch (err) {
      setError(err.message)
    }
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
  }

  return (
    <main className="container">
      <header className="topbar">
        <div className="brand-mark">H+</div>
        <div>
          <h1>Hospital Management System</h1>
          <p>Patient Management</p>
        </div>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">HOSPITAL ADMINISTRATION</p>
          <h2>Patient Registration</h2>
          <p className="muted">Register patients and manage their basic information.</p>
        </div>
        <div className="count-card">
          <span>Total patients</span>
          <strong>{patients.length}</strong>
        </div>
      </section>

      {message && <div className="alert success">{message}</div>}
      {error && <div className="alert error">{error}</div>}

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>{editingId ? 'Update patient' : 'Register new patient'}</h3>
            <p className="muted">Fields marked * are required.</p>
          </div>
          {editingId && <button className="button secondary" onClick={cancelEdit}>Cancel edit</button>}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Patient full name *
              <input name="fullName" value={form.fullName} onChange={handleChange}
                placeholder="Enter patient name" required maxLength="120" />
            </label>
            <label>
              Phone number *
              <input name="phone" value={form.phone} onChange={handleChange}
                placeholder="Enter phone number" required maxLength="20" />
            </label>
            <label>
              Date of birth
              <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
            </label>
            <label>
              Gender
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </select>
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="patient@example.com" />
            </label>
            <label>
              Blood group
              <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
                <option value="">Select blood group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(group =>
                  <option key={group}>{group}</option>
                )}
              </select>
            </label>
            <label className="wide">
              Address
              <textarea name="address" value={form.address} onChange={handleChange}
                placeholder="Enter patient address" rows="2" />
            </label>
            <label className="wide">
              Allergies
              <textarea name="allergies" value={form.allergies} onChange={handleChange}
                placeholder="Enter known allergies, or write None" rows="2" />
            </label>
          </div>
          <div className="form-actions">
            <button className="button primary" type="submit">
              {editingId ? 'Save changes' : 'Register patient'}
            </button>
            {!editingId && <button className="button secondary" type="button" onClick={() => setForm(emptyForm)}>Clear</button>}
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Patient records</h3>
            <p className="muted">Records loaded from the Spring Boot API and MySQL database.</p>
          </div>
          <button className="button secondary" onClick={loadPatients}>Refresh</button>
        </div>

        {loading ? <p>Loading patients...</p> : patients.length === 0 ? (
          <p className="empty">No patients found. Register your first patient above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Patient</th><th>Phone</th><th>Date of birth</th>
                  <th>Gender</th><th>Blood group</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(patient => (
                  <tr key={patient.id}>
                    <td>{patient.id}</td>
                    <td><strong>{patient.fullName}</strong><small>{patient.email}</small></td>
                    <td>{patient.phone}</td>
                    <td>{patient.dateOfBirth || '—'}</td>
                    <td>{patient.gender || '—'}</td>
                    <td>{patient.bloodGroup || '—'}</td>
                    <td className="actions">
                      <button className="text-button" onClick={() => startEdit(patient)}>Edit</button>
                      <button className="text-button danger-text" onClick={() => handleDelete(patient.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Hospital Management System · Patient module starter</footer>
    </main>
  )
}
