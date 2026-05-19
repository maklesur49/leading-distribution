'use client'

import {
  useEffect,
  useState
} from 'react'

import { api } from '../../services/api'
import { socket } from '../../services/socket'

export default function Dashboard() {

  const [providers, setProviders] =
    useState([])

  const loadProviders = async () => {

    try {

      const res =
        await api.get('/providers')

      setProviders(res.data)

    } catch (err) {

      console.log(err)

    }

  }

  useEffect(() => {

    loadProviders()

    socket.on(
      'leadCreated',
      () => {

        loadProviders()

      }
    )

    return () => {

      socket.off('leadCreated')

    }

  }, [])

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
          fontSize: '50px',
          marginBottom: '40px'
        }}
      >
        Provider Dashboard
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}
      >

        {providers.map((provider) => (

          <div
            key={provider.id}
            style={{
              border: '1px solid gray',
              padding: '20px',
              borderRadius: '10px'
            }}
          >

            <h2
              style={{
                fontSize: '28px'
              }}
            >
              {provider.name}
            </h2>

            <p>
              Remaining Quota:
              {' '}
              {provider.monthlyQuota -
                provider.usedQuota}
            </p>

            <p>
              Leads Received:
              {' '}
              {provider.usedQuota}
            </p>

            <div
              style={{
                marginTop: '20px'
              }}
            >

              {provider.assignments.map((item) => (

                <div
                  key={item.id}
                  style={{
                    border: '1px solid gray',
                    padding: '10px',
                    marginBottom: '10px',
                    borderRadius: '8px'
                  }}
                >

                  <p>
                    {item.lead.name}
                  </p>

                  <p>
                    {item.lead.phone}
                  </p>

                  <p>
                    {item.lead.city}
                  </p>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}