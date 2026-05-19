'use client'

import { useState } from 'react'
import { api } from '../../services/api'

export default function Page() {

  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    description: '',
    serviceId: 1
  })

  const submit = async (e) => {

    e.preventDefault()

    try {

      await api.post('/leads', {
        ...form,
        serviceId: Number(form.serviceId)
      })

      alert('Lead Created Successfully')

    } catch (err) {

      console.log(err)

      alert('Error Creating Lead')

    }

  }

  return (

    <div
      style={{
        background: 'black',
        color: 'white',
        minHeight: '100vh',
        padding: '40px'
      }}
    >

      <h1
        style={{
          fontSize: '60px',
          marginBottom: '40px'
        }}
      >
        Request Service
      </h1>

      <form
        onSubmit={submit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxWidth: '500px'
        }}
      >

        <input
          placeholder="Name"
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: '1px solid gray',
            borderRadius: '8px',
            fontSize: '16px'
          }}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />

        <input
          placeholder="Phone"
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: '1px solid gray',
            borderRadius: '8px',
            fontSize: '16px'
          }}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value
            })
          }
        />

        <input
          placeholder="City"
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: '1px solid gray',
            borderRadius: '8px',
            fontSize: '16px'
          }}
          onChange={(e) =>
            setForm({
              ...form,
              city: e.target.value
            })
          }
        />

        <textarea
          placeholder="Description"
          rows={5}
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: '1px solid gray',
            borderRadius: '8px',
            fontSize: '16px'
          }}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value
            })
          }
        />

        <select
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: '1px solid gray',
            borderRadius: '8px',
            fontSize: '16px'
          }}
          onChange={(e) =>
            setForm({
              ...form,
              serviceId: e.target.value
            })
          }
        >

          <option value="1">
            Service 1
          </option>

          <option value="2">
            Service 2
          </option>

          <option value="3">
            Service 3
          </option>

        </select>

        <button
          style={{
            padding: '15px',
            background: 'white',
            color: 'black',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '16px'
          }}
        >
          Submit
        </button>

      </form>

    </div>

  )

}