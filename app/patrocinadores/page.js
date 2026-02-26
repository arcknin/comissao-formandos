'use client'

import { useState, useEffect } from "react"
import { supabase } from "../../lib/supabase"

export default function Patrocinadores() {
    

  const [nome, setNome] = useState("")
  const [oferece, setOferece] = useState("")
  const [valor, setValor] = useState("")
  const [dados, setDados] = useState([])

  async function buscarPatrocinadores() {
    const { data } = await supabase
      .from("patrocinadores")
      .select("*")
      .order("id", { ascending: true })

    setDados(data || [])
  }

 async function inserirPatrocinador(e) {
  e.preventDefault()

  const valorNumerico = parseFloat(valor)

  const { error } = await supabase
    .from("patrocinadores")
    .insert([
      {
        nome,
        oferece,
        valor_estimado: valorNumerico
      }
    ])

  if (error) {
    alert(error.message)
    return
  }

  await supabase.from("financeiro").insert([
    {
      tipo: "entrada",
      descricao: `Patrocinador - ${nome}`,
      valor: valorNumerico
    }
  ])

  setNome("")
  setOferece("")
  setValor("")
  buscarPatrocinadores()
}

  useEffect(() => {
  async function buscar() {
    const { data } = await supabase
      .from("patrocinadores")
      .select("*")
      .order("id", { ascending: true })

    setDados(data || [])
  }

  buscar()
}, [])  

  return (
  <div className="min-h-screen bg-gray-100 flex justify-center items-start p-10">
    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">

      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Cadastro de Patrocinadores
      </h1>

      {/* FORM */}
      <form onSubmit={inserirPatrocinador} className="space-y-4 mb-8">

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Nome do Patrocinador
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ex: Joacir"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            O que ele oferece
          </label>
          <input
            type="text"
            value={oferece}
            onChange={(e) => setOferece(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Ex: Apoio financeiro, camisetas..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Valor Estimado (R$)
          </label>
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="1000"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Salvar Patrocinador
        </button>

      </form>

      {/* LISTA */}
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Patrocinadores Cadastrados
      </h2>

      <div className="space-y-3">
        {dados.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-gray-50 p-4 rounded-xl shadow-sm"
          >
            <div>
              <p className="font-semibold text-gray-800">
                {item.nome}
              </p>
              <p className="text-sm text-gray-500">
                Oferece: {item.oferece}
              </p>
              <p className="text-sm text-green-600 font-medium">
                R$ {item.valor_estimado}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
  )
}