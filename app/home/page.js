import { createClient } from '../../lib/supabase/server'

export default async function Produtos() {
  const supabase = await createClient()
  const { data: produtos, error } = await supabase.from('produtos').select('*')

  if (error) {
    return <p>Erro: {error.message}</p>
  }

  return (
    <div>
      <h1>Produtos</h1>
      {produtos.map((p) => (
        <div key={p.id}>
          {p.nome} --- R$ {p.preco}
        </div>
      ))}
    </div>
  )
}