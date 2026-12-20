import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard, CalendarDays, Users, Building2, Settings, Search,
  Bell, Plus, ChevronDown, ChevronLeft, ChevronRight, MoreHorizontal,
  Clock3, UserCheck, AlertTriangle, Download, Filter, Menu, X,
  ClipboardList, ShieldCheck, LogOut, Pencil, Trash2, Check, Sparkles
} from 'lucide-react'
import { supabaseConfigured } from './supabase'
import './styles.css'

const initialEmployees = [
  { id: 1, name: 'Daniel', role: 'Açougueiro', department: 'Açougue', status: 'Ativo', skills: ['Açougue'] },
  { id: 2, name: 'Renata', role: 'Açougueira', department: 'Açougue', status: 'Ativo', skills: ['Açougue'] },
  { id: 3, name: 'Geovana', role: 'Atendente', department: 'Padaria', status: 'Ativo', skills: ['Padaria'] },
  { id: 4, name: 'Valquiria', role: 'Atendente', department: 'Padaria', status: 'Ativo', skills: ['Padaria'] },
  { id: 5, name: 'Cidilene', role: 'Atendente', department: 'Padaria', status: 'Ativo', skills: ['Padaria'] },
  { id: 6, name: 'Felipe', role: 'Atendente', department: 'Balcão', status: 'Ativo', skills: ['Balcão', 'Açougue'] },
  { id: 7, name: 'Marcela', role: 'Atendente', department: 'Balcão', status: 'Ativo', skills: ['Balcão'] },
  { id: 8, name: 'Tatila', role: 'Auxiliar de escritório', department: 'Escritório', status: 'Ativo', skills: ['Escritório'] },
  { id: 9, name: 'Amanda', role: 'Auxiliar de escritório', department: 'Escritório', status: 'Ativo', skills: ['Escritório'] },
  { id: 10, name: 'Deisiele', role: 'Operadora de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa'] },
  { id: 11, name: 'Rayane', role: 'Operadora de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa'] },
  { id: 12, name: 'Mariane', role: 'Operadora de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa'] },
  { id: 13, name: 'Sandra', role: 'Operadora de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa'] },
  { id: 14, name: 'Katia', role: 'Operadora de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa'] },
  { id: 15, name: 'Raphael', role: 'Operador de caixa', department: 'Caixa', status: 'Ativo', skills: ['Caixa', 'Açougue', 'Padaria'] },
  { id: 16, name: 'Amadeu', role: 'Apoio geral', department: 'Apoio geral', status: 'Ativo', skills: ['Apoio geral', 'Açougue', 'Padaria', 'Balcão', 'Caixa'] },
]
const departments = ['Açougue', 'Padaria', 'Balcão', 'Escritório', 'Caixa', 'Apoio geral']
const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const readSaved = () => {
  try { return JSON.parse(localStorage.getItem('elshaday-employees')) || initialEmployees }
  catch { return initialEmployees }
}
const moneylessDate = new Date()
const weekLabel = 'Semana atual'

function App() {
  const [employees, setEmployees] = useState(readSaved)
  const [page, setPage] = useState('Visão geral')
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('Todos os setores')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [mobileNav, setMobileNav] = useState(false)
  const [notice, setNotice] = useState('')
  const [form, setForm] = useState({ name: '', role: '', department: 'Caixa' })
  const active = employees.filter(e => e.status === 'Ativo').length
  const filtered = useMemo(() => employees.filter(e =>
    (e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase())) &&
    (departmentFilter === 'Todos os setores' || e.department === departmentFilter)
  ), [employees, search, departmentFilter])

  function persist(next) {
    setEmployees(next)
    localStorage.setItem('elshaday-employees', JSON.stringify(next))
  }
  function openNew() {
    setEditing(null); setForm({ name: '', role: '', department: 'Caixa' }); setShowForm(true)
  }
  function openEdit(person) {
    setEditing(person.id); setForm({ name: person.name, role: person.role, department: person.department }); setShowForm(true)
  }
  function saveEmployee(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.role.trim()) return
    const next = editing
      ? employees.map(e => e.id === editing ? { ...e, ...form } : e)
      : [...employees, { id: Date.now(), ...form, status: 'Ativo', skills: [form.department] }]
    persist(next); setShowForm(false); setNotice(editing ? 'Cadastro atualizado.' : 'Funcionário adicionado.')
    setTimeout(() => setNotice(''), 2600)
  }
  function removeEmployee(id) {
    if (!confirm('Deseja realmente remover este funcionário da lista?')) return
    persist(employees.filter(e => e.id !== id))
  }
  function exportCsv() {
    const rows = [['Nome', 'Cargo', 'Setor', 'Status'], ...filtered.map(e => [e.name, e.role, e.department, e.status])]
    const csv = rows.map(row => row.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(';')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' }))
    link.download = 'equipe-el-shaday.csv'; link.click(); URL.revokeObjectURL(link.href)
  }

  const nav = [
    { label: 'Visão geral', icon: LayoutDashboard, group: 'MENU PRINCIPAL' },
    { label: 'Escalas', icon: CalendarDays },
    { label: 'Funcionários', icon: Users },
    { label: 'Setores', icon: Building2 },
    { label: 'Conformidade', icon: ShieldCheck, group: 'GESTÃO' },
    { label: 'Configurações', icon: Settings },
  ]

  return <div className="app-shell">
    <aside className={'sidebar ' + (mobileNav ? 'sidebar-open' : '')}>
      <div className="brand">
        <div className="brand-mark">EL</div>
        <div><strong>EL SHADAY</strong><span>GESTÃO</span></div>
        <button className="mobile-close icon-button" onClick={() => setMobileNav(false)}><X size={19}/></button>
      </div>
      <div className="store-chip"><span className="store-dot"/><span>Supermercado</span><ChevronDown size={14}/></div>
      <nav className="nav-list">
        {nav.map((item, i) => <React.Fragment key={item.label}>
          {item.group && <div className="nav-group">{item.group}</div>}
          <button className={'nav-item ' + (page === item.label ? 'active' : '')} onClick={() => { setPage(item.label); setMobileNav(false) }}>
            <item.icon size={18}/><span>{item.label}</span>{item.label === 'Escalas' && <span className="nav-pill">Novo</span>}
          </button>
        </React.Fragment>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card"><div className="help-icon"><Sparkles size={17}/></div><strong>Precisa de ajuda?</strong><p>Organize sua equipe com mais praticidade.</p><button onClick={() => setNotice('Central de ajuda estará disponível em uma próxima atualização.')}>Acessar suporte <span>→</span></button></div>
        <div className="profile"><div className="avatar">AD</div><div className="profile-info"><strong>Administrador</strong><span>Gestão da loja</span></div><MoreHorizontal size={19}/></div>
      </div>
    </aside>
    {mobileNav && <button className="scrim" aria-label="Fechar menu" onClick={() => setMobileNav(false)}/>}
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)}><Menu size={21}/></button>
        <div className="breadcrumb">EL Shaday <span>/</span> <strong>{page}</strong></div>
        <div className="top-actions"><div className="today-label">{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' }).format(moneylessDate)}</div><button className="icon-button notification"><Bell size={19}/><i/></button><div className="top-avatar">AD</div></div>
      </header>
      <div className="page-content">
        {page === 'Visão geral' && <Dashboard employees={employees} active={active} setPage={setPage}/>}
        {page === 'Funcionários' && <section>
          <div className="page-heading"><div><div className="eyebrow">GESTÃO DE PESSOAS</div><h1>Funcionários</h1><p>Gerencie os colaboradores e suas informações.</p></div><button className="primary-button" onClick={openNew}><Plus size={17}/> Novo funcionário</button></div>
          <div className="stats-row compact-stats"><Stat icon={Users} label="Total de funcionários" value={employees.length} tone="blue"/><Stat icon={UserCheck} label="Ativos" value={active} tone="green"/><Stat icon={Building2} label="Setores" value={departments.length} tone="purple"/></div>
          <div className="panel table-panel">
            <div className="table-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar funcionário..."/></div><select value={departmentFilter} onChange={e => setDepartmentFilter(e.target.value)}><option>Todos os setores</option>{departments.map(d => <option key={d}>{d}</option>)}</select><button className="outline-button" onClick={exportCsv}><Download size={16}/> Exportar</button></div>
            <div className="table-scroll"><table><thead><tr><th>FUNCIONÁRIO</th><th>CARGO</th><th>SETOR</th><th>STATUS</th><th></th></tr></thead><tbody>
              {filtered.map(person => <tr key={person.id}><td><div className="person-cell"><div className="person-avatar">{person.name.slice(0,1).toUpperCase()}</div><strong>{person.name}</strong></div></td><td>{person.role}</td><td><span className="dept-tag">{person.department}</span></td><td><span className="status"><i/>{person.status}</span></td><td><div className="row-actions"><button title="Editar" onClick={() => openEdit(person)}><Pencil size={15}/></button><button title="Remover" onClick={() => removeEmployee(person.id)}><Trash2 size={15}/></button></div></td></tr>)}
              {filtered.length === 0 && <tr><td colSpan="5" className="empty">Nenhum funcionário encontrado.</td></tr>}
            </tbody></table></div><div className="table-footer">Mostrando <strong>{filtered.length}</strong> de <strong>{employees.length}</strong> funcionários</div>
          </div>
        </section>}
        {page === 'Escalas' && <Schedule employees={employees}/>}
        {page === 'Setores' && <section><div className="page-heading"><div><div className="eyebrow">ESTRUTURA DA LOJA</div><h1>Setores</h1><p>Visão dos departamentos cadastrados.</p></div></div><div className="department-grid">{departments.map((d, i) => <div className="panel department-card" key={d}><div className={'department-icon dept-' + i}><Building2 size={20}/></div><h3>{d}</h3><p>{employees.filter(e => e.department === d && e.status === 'Ativo').length} colaboradores principais</p><span>Setor cadastrado</span></div>)}</div><div className="info-note"><AlertTriangle size={18}/><span>As habilidades de substituição já estão registradas no cadastro inicial. A configuração detalhada de cobertura por turno será adicionada nas próximas etapas.</span></div></section>}
        {page === 'Conformidade' && <section><div className="page-heading"><div><div className="eyebrow">REGRAS E PREVENÇÃO</div><h1>Conformidade trabalhista</h1><p>Acompanhe os parâmetros que precisam ser configurados e validados.</p></div></div><div className="panel compliance-panel"><div className="compliance-head"><ShieldCheck size={22}/><div><strong>Configuração inicial pendente</strong><span>Não há regras legais ou convenção coletiva validadas neste ambiente.</span></div></div><div className="check-row"><AlertTriangle size={17}/><div><strong>Jornada e intervalos</strong><p>Definir contratos, turnos e intervalos de cada colaborador.</p></div><span className="pending">Pendente</span></div><div className="check-row"><AlertTriangle size={17}/><div><strong>Convenção coletiva aplicável</strong><p>Confirmar enquadramento sindical e CCT vigente para a loja.</p></div><span className="pending">Pendente</span></div><div className="check-row"><AlertTriangle size={17}/><div><strong>Domingos e feriados</strong><p>Validar regras atuais e condições específicas da categoria.</p></div><span className="pending">Pendente</span></div><div className="legal-foot">Este painel é informativo. O sistema não declara uma escala como legal sem parâmetros, fontes e validação adequados.</div></div></section>}
        {page === 'Configurações' && <section><div className="page-heading"><div><div className="eyebrow">SISTEMA</div><h1>Configurações</h1><p>Dados gerais e conexão do ambiente.</p></div></div><div className="panel settings-panel"><div className="settings-line"><div><strong>Supermercado EL Shaday</strong><p>Magé — Rio de Janeiro</p></div><span className="status"><i/>Ativo</span></div><div className="settings-line"><div><strong>Banco de dados</strong><p>{supabaseConfigured ? 'Variáveis do Supabase detectadas.' : 'Ainda não conectado. Configure as variáveis na Vercel.'}</p></div><span className={'connection ' + (supabaseConfigured ? 'connected' : '')}>{supabaseConfigured ? 'Configurado' : 'Pendente'}</span></div><div className="settings-line"><div><strong>Armazenamento atual</strong><p>Os cadastros desta primeira versão ficam salvos neste navegador.</p></div><span className="connection">Local</span></div><div className="legal-foot">Antes de usar em produção, configure Supabase Auth, tabelas e políticas de segurança (RLS). Não insira senhas ou chaves secretas no código.</div></div></section>}
      </div>
    </main>
    {notice && <div className="toast"><Check size={17}/>{notice}</div>}
    {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false) }}><form className="modal" onSubmit={saveEmployee}><div className="modal-head"><div><span className="eyebrow">CADASTRO DE EQUIPE</span><h2>{editing ? 'Editar funcionário' : 'Novo funcionário'}</h2></div><button type="button" className="icon-button" onClick={() => setShowForm(false)}><X size={19}/></button></div><label>Nome completo<input autoFocus value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Digite o nome" required/></label><label>Cargo<input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Ex.: Operador de caixa" required/></label><label>Setor<select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>{departments.map(d => <option key={d}>{d}</option>)}</select></label><div className="modal-actions"><button type="button" className="outline-button" onClick={() => setShowForm(false)}>Cancelar</button><button className="primary-button"><Check size={16}/> Salvar funcionário</button></div></form></div>}
  </div>
}

function Stat({ icon: Icon, label, value, tone }) {
  return <div className="panel stat-card"><div className={'stat-icon ' + tone}><Icon size={19}/></div><div><span>{label}</span><strong>{value}</strong></div></div>
}
function Dashboard({ employees, active, setPage }) {
  const counts = departments.map(d => ({ name: d, count: employees.filter(e => e.department === d && e.status === 'Ativo').length }))
  return <section>
    <div className="welcome-row"><div><div className="eyebrow">PAINEL DE CONTROLE</div><h1>Bom dia! <span>☀️</span></h1><p>Acompanhe a operação e a organização da sua equipe.</p></div><button className="outline-button" onClick={() => setPage('Escalas')}><CalendarDays size={16}/> Ver escalas</button></div>
    <div className="stats-row"><Stat icon={Users} label="Total de funcionários" value={employees.length} tone="blue"/><Stat icon={UserCheck} label="Colaboradores ativos" value={active} tone="green"/><Stat icon={Building2} label="Setores cadastrados" value={departments.length} tone="purple"/><Stat icon={CalendarDays} label="Escala publicada" value="—" tone="orange"/></div>
    <div className="dashboard-grid"><div className="panel overview-panel"><div className="panel-heading"><div><h2>Equipe por setor</h2><p>Distribuição dos colaboradores ativos</p></div><button className="text-button" onClick={() => setPage('Funcionários')}>Ver equipe <span>→</span></button></div><div className="department-bars">{counts.map((d, i) => <div className="bar-row" key={d.name}><div><span>{d.name}</span><strong>{d.count}</strong></div><div className="bar-track"><i style={{ width: employees.length ? (d.count / employees.length * 100) + '%' : '0%' }} className={'bar-fill fill-' + i}/></div></div>)}</div></div>
      <div className="panel quick-panel"><div className="panel-heading"><div><h2>Acesso rápido</h2><p>Atalhos de gestão</p></div></div><button onClick={() => setPage('Funcionários')}><span className="quick-icon"><Users size={18}/></span><span><strong>Gerenciar funcionários</strong><small>Cadastros e cargos</small></span><ChevronRight size={17}/></button><button onClick={() => setPage('Escalas')}><span className="quick-icon"><CalendarDays size={18}/></span><span><strong>Organizar escalas</strong><small>Visualizar semana</small></span><ChevronRight size={17}/></button><button onClick={() => setPage('Conformidade')}><span className="quick-icon"><ShieldCheck size={18}/></span><span><strong>Regras trabalhistas</strong><small>Configurar parâmetros</small></span><ChevronRight size={17}/></button></div></div>
    <div className="panel attention-panel"><div className="attention-icon"><AlertTriangle size={19}/></div><div><strong>Complete as configurações para começar</strong><p>Cadastre jornadas, horários de funcionamento e cobertura mínima de cada setor antes de gerar uma escala confiável.</p></div><button onClick={() => setPage('Configurações')}>Configurar agora <span>→</span></button></div>
  </section>
}
function Schedule({ employees }) {
  const [weekOffset, setWeekOffset] = useState(0)
  const [dept, setDept] = useState('Todos os setores')
  const filtered = employees.filter(e => dept === 'Todos os setores' || e.department === dept)
  return <section><div className="page-heading"><div><div className="eyebrow">PLANEJAMENTO DE EQUIPE</div><h1>Escalas de trabalho</h1><p>Visualize a organização semanal dos colaboradores.</p></div><button className="primary-button" onClick={() => alert('O gerador automático será ativado após cadastrar jornadas, disponibilidade, horários da loja e cobertura mínima por setor. Nenhuma escala fictícia será publicada.') }><Sparkles size={17}/> Gerar escala</button></div>
    <div className="schedule-toolbar panel"><div className="week-switch"><button onClick={() => setWeekOffset(v => v - 1)}><ChevronLeft size={18}/></button><strong>{weekOffset === 0 ? weekLabel : weekOffset > 0 ? 'Próxima semana' : 'Semana anterior'}</strong><button onClick={() => setWeekOffset(v => v + 1)}><ChevronRight size={18}/></button></div><select value={dept} onChange={e => setDept(e.target.value)}><option>Todos os setores</option>{departments.map(d => <option key={d}>{d}</option>)}</select><button className="outline-button" onClick={() => window.print()}><Download size={16}/> Imprimir</button></div>
    <div className="panel schedule-panel"><div className="schedule-empty"><div className="empty-calendar"><CalendarDays size={27}/></div><h2>Nenhuma escala cadastrada</h2><p>Quando os horários e as regras da equipe estiverem configurados, você poderá montar e revisar a escala semanal aqui.</p><div className="empty-checks"><span><Check size={15}/> Equipe cadastrada ({filtered.length})</span><span><Clock3 size={15}/> Jornadas ainda não configuradas</span><span><ShieldCheck size={15}/> Validação pendente</span></div></div></div>
    <div className="info-note"><AlertTriangle size={18}/><span>O sistema ainda não gera nem valida escalas automaticamente. Não publique horários antes de configurar jornadas, folgas, intervalos e regras coletivas aplicáveis.</span></div>
  </section>
}
createRoot(document.getElementById('root')).render(<App />)