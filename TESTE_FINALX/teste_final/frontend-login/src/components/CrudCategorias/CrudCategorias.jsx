import { useEffect, useState } from "react";
import "./CrudCategorias.css";

const API_CATEGORIAS = "http://localhost:4000/api/categorias";

export default function CrudCategorias() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    descricao: "",
  });

  const emEdicao = form.id !== null;

  // Carregar lista inicial da API (apenas uma vez)
  useEffect(() => {
    async function carregarCategorias() {
      const res = await fetch(API_CATEGORIAS);
      const dados = await res.json();
      setLista(dados || []);
    }
    carregarCategorias();
  }, []);

  // Atualiza o formulário quando o usuário digita
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  // Limpa o formulário
  function limparForm() {
    setForm({ id: null, nome: "", descricao: "" });
  }

  // Cria uma nova categoria
  async function criarCategoria() {
    if (!form.nome.trim()) {
      alert("Informe o nome da categoria.");
      return;
    }
    if (!form.descricao.trim()) {
      alert("Informe a descrição da categoria.");
      return;
    }

    const res = await fetch(API_CATEGORIAS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
      }),
    });

    const novo = await res.json();
    setLista((antiga) => [novo, ...antiga]);
    limparForm();
  }

  // Atualiza uma categoria existente
  async function atualizarCategoria() {
    const res = await fetch(`${API_CATEGORIAS}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        descricao: form.descricao,
      }),
    });

    const atualizado = await res.json();
    setLista((itens) =>
      itens.map((a) => (a.id === atualizado.id ? atualizado : a))
    );
    limparForm();
  }

  // Remove uma categoria
  async function removerCategoria(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja remover esta Categoria?"
    );
    if (!confirmar) return;

    await fetch(`${API_CATEGORIAS}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((a) => a.id !== id));
  }

  // Preenche o formulário para edição
  function iniciarEdicao(categoria) {
    setForm(categoria);
  }

  // Lida com o submit do formulário
  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarCategoria();
    else criarCategoria();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Categorias</h2>
      <p className="crud__subtitle">CRUD simples de Categorias consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: Drama"
            />
          </div>
          <div className="form-field">
            <label className="label">Descrição</label>
            <input
              className="input"
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Ex.: Descrição"
            />
          </div>
        </div>
        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Descrição</th>
            <th className="th">Ações</th>
          </tr>
        </thead>

        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>
                — Nenhuma Categoria cadastrada —
              </td>
            </tr>
          ) : (
            lista.map((a) => (
              <tr key={a.id}>
                <td className="td">{a.nome}</td>
                <td className="td">{a.descricao}</td>
                <td className="td">
                  <div className="row-actions">
                    <button
                      className="btn btn-small"
                      onClick={() => iniciarEdicao(a)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-small"
                      onClick={() => removerCategoria(a.id)}
                    >
                      Remover
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
