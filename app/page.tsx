export default function Home() {
  return (
     <section className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-20 px-6">
      
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
        Propostas para arrecadar o dinheiro necessario
      </h1>

      <div className="grid gap-10 md:grid-cols-2 max-w-6xl mx-auto">

        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-lg p-10 relative hover:-translate-y-3 hover:shadow-2xl transition duration-300">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-500 rounded-t-2xl"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Mensalidade de 10 meses
          </h2>
          <p className="text-gray-600 text-lg">
            A principio no valor de 180,00 reais.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-10 relative hover:-translate-y-3 hover:shadow-2xl transition duration-300">
          <div className="absolute top-0 left-0 w-full h-2 bg-blue-500 rounded-t-2xl"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Venda de 1 bloco de rifa bimestral por aluno
          </h2>
          <p className="text-gray-600 text-lg">
            30 números, no valor de 5,00 reais
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-lg p-10 relative hover:-translate-y-3 hover:shadow-2xl transition duration-300">
          <div className="absolute top-0 left-0 w-full h-2 bg-yellow-500 rounded-t-2xl"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Para os alunos hiposuficientes:
          </h2>
          <p className="text-gray-600 text-lg">
            A turma vendera um bloco de rifa com 90 numero a 5,00 reais
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl shadow-lg p-10 relative hover:-translate-y-3 hover:shadow-2xl transition duration-300">
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500 rounded-t-2xl"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Parcerias e Patrocinios
          </h2>
          <p className="text-gray-600 text-lg">
            Contamos com a colaboração de empresas e instituições para apoiar nossa formatura.
          </p>
        </div>

      </div>
    </section>
  )
}
