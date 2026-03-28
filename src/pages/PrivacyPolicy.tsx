import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Container } from '../components/ui/Container'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2
        className="font-heading text-2xl leading-snug"
        style={{ color: '#1e1612' }}
      >
        {title}
      </h2>
      <div
        className="mt-1 h-px w-12"
        style={{ background: 'linear-gradient(90deg, #c8a96b, transparent)' }}
      />
      <div className="mt-5 space-y-4 text-[0.9rem] leading-7" style={{ color: '#4a3c34' }}>
        {children}
      </div>
    </section>
  )
}

export function PrivacyPolicy({ onClose }: { onClose: () => void }) {
  // Fecha com Esc
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Bloqueia scroll do body
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9500] overflow-y-auto"
      style={{ background: 'var(--color-background)' }}
    >
      {/* Header fixo com botão voltar */}
      <div
        className="sticky top-0 z-10 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-xl"
      >
        <Container className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            {/* Logo pequena */}
            <span
              className="font-heading text-xl tracking-[0.14em]"
              style={{ color: 'var(--color-text-primary)' }}
            >
              MOROSSINO
            </span>
            <span
              className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.3em] sm:block"
              style={{ color: 'var(--color-accent)' }}
            >
              · Estética Premium
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-2 text-sm font-semibold transition-colors hover:bg-[var(--color-surface)]"
            style={{ color: 'var(--color-text-primary)' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </button>
        </Container>
      </div>

      {/* Conteúdo */}
      <Container className="pb-24 pt-12">
        <div className="mx-auto max-w-3xl">

          {/* Cabeçalho */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-[0.26em]"
              style={{ color: 'var(--color-accent)' }}
            >
              Documento Legal
            </p>
            <h1
              className="font-heading mt-3 text-4xl leading-tight md:text-5xl"
              style={{ color: '#1e1612' }}
            >
              Política de Privacidade
            </h1>
            <p className="mt-4 text-sm" style={{ color: 'var(--color-text-light)' }}>
              Última atualização: março de 2026 · MOROSSINO Estética Premium
            </p>

            {/* Linha decorativa */}
            <div
              className="mt-6 h-px w-full"
              style={{ background: 'linear-gradient(90deg, rgba(200,169,107,0.5), transparent)' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="mt-8 text-[0.9rem] leading-7" style={{ color: '#4a3c34' }}>
              A MOROSSINO Estética Premium ("MOROSSINO", "nós" ou "nosso") respeita a privacidade
              de seus clientes e visitantes. Esta Política de Privacidade descreve como coletamos,
              usamos, armazenamos e protegemos suas informações pessoais, em conformidade com a
              Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
            </p>

            <Section title="1. Quem somos">
              <p>
                <strong>Razão Social:</strong> MOROSSINO Estética Premium<br />
                <strong>Endereço:</strong> Rua Nossa Senhora da Conceição, 876, Centro, Sapucaia do Sul — RS<br />
                <strong>Contato:</strong> (51) 3451-6782 | WhatsApp disponível no site<br />
                <strong>Responsável pelos dados:</strong> Thais Morossino
              </p>
            </Section>

            <Section title="2. Dados que coletamos">
              <p>
                Podemos coletar as seguintes categorias de dados pessoais quando você entra em contato
                conosco, agenda um atendimento ou navega em nosso site:
              </p>
              <ul className="ml-5 list-disc space-y-2">
                <li>
                  <strong>Dados de identificação:</strong> nome completo e apelido ou nome social.
                </li>
                <li>
                  <strong>Dados de contato:</strong> número de telefone (WhatsApp) e, quando fornecido,
                  endereço de e-mail.
                </li>
                <li>
                  <strong>Dados de agendamento:</strong> data e horário de atendimento, serviço
                  escolhido e histórico de visitas.
                </li>
                <li>
                  <strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas
                  visitadas e tempo de permanência, coletados por meio de cookies analíticos.
                </li>
                <li>
                  <strong>Dados de imagem:</strong> fotografias de resultados de atendimento, somente
                  mediante autorização expressa e individual da cliente.
                </li>
              </ul>
            </Section>

            <Section title="3. Finalidade do tratamento">
              <p>Utilizamos seus dados pessoais para as seguintes finalidades:</p>
              <ul className="ml-5 list-disc space-y-2">
                <li>Confirmar, gerenciar e lembrar agendamentos de atendimento;</li>
                <li>Responder dúvidas e solicitações enviadas pelo WhatsApp ou telefone;</li>
                <li>Enviar lembretes de horário e informações sobre serviços, quando solicitado;</li>
                <li>Compartilhar fotos de resultados em redes sociais, somente com autorização;</li>
                <li>Analisar o desempenho do site e melhorar a experiência de navegação;</li>
                <li>Cumprir obrigações legais e regulatórias aplicáveis.</li>
              </ul>
            </Section>

            <Section title="4. Base legal">
              <p>
                O tratamento dos seus dados pessoais está fundamentado nas seguintes bases legais
                previstas pela LGPD (art. 7º):
              </p>
              <ul className="ml-5 list-disc space-y-2">
                <li>
                  <strong>Execução de contrato</strong> (art. 7º, V): para realizar o agendamento e
                  a prestação dos serviços solicitados.
                </li>
                <li>
                  <strong>Consentimento</strong> (art. 7º, I): para o envio de comunicações
                  promocionais e o uso de imagens em redes sociais.
                </li>
                <li>
                  <strong>Legítimo interesse</strong> (art. 7º, IX): para análise de desempenho do
                  site e melhoria contínua dos serviços.
                </li>
                <li>
                  <strong>Cumprimento de obrigação legal</strong> (art. 7º, II): para atender
                  exigências fiscais e regulatórias.
                </li>
              </ul>
            </Section>

            <Section title="5. Compartilhamento de dados">
              <p>
                A MOROSSINO não vende, aluga ou cede seus dados pessoais a terceiros para fins
                comerciais. Podemos compartilhar informações apenas nas seguintes hipóteses:
              </p>
              <ul className="ml-5 list-disc space-y-2">
                <li>
                  Com prestadores de serviços tecnológicos necessários à operação do site
                  (hospedagem, análise de tráfego), sob obrigação de confidencialidade;
                </li>
                <li>
                  Com autoridades públicas, mediante ordem judicial ou obrigação legal;
                </li>
                <li>
                  Com o WhatsApp (Meta Platforms), ao utilizar o canal de comunicação disponível
                  no site — sujeito à{' '}
                  <a
                    href="https://www.whatsapp.com/legal/privacy-policy"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:opacity-80"
                    style={{ color: 'var(--color-accent)' }}
                  >
                    Política de Privacidade do WhatsApp
                  </a>.
                </li>
              </ul>
            </Section>

            <Section title="6. Armazenamento e segurança">
              <p>
                Seus dados são armazenados em ambientes seguros e com controle de acesso restrito.
                Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações
                contra acesso não autorizado, perda, destruição ou divulgação indevida.
              </p>
              <p>
                Os dados de agendamento são mantidos pelo prazo necessário à prestação dos serviços
                e por até <strong>5 (cinco) anos</strong> após o último atendimento, para fins de
                histórico e obrigações legais. Dados de navegação são anonimizados ou excluídos em
                até 12 meses.
              </p>
            </Section>

            <Section title="7. Seus direitos (LGPD)">
              <p>
                Como titular dos dados, você tem os seguintes direitos, que podem ser exercidos a
                qualquer momento:
              </p>
              <ul className="ml-5 list-disc space-y-2">
                <li><strong>Confirmação e acesso</strong> — saber se tratamos seus dados e ter acesso a eles;</li>
                <li><strong>Correção</strong> — solicitar a atualização de dados incompletos ou desatualizados;</li>
                <li><strong>Anonimização, bloqueio ou eliminação</strong> — de dados desnecessários ou tratados em desconformidade;</li>
                <li><strong>Portabilidade</strong> — receber seus dados em formato estruturado;</li>
                <li><strong>Revogação do consentimento</strong> — a qualquer momento, sem custo;</li>
                <li><strong>Oposição</strong> — se discordar de alguma finalidade de tratamento.</li>
              </ul>
              <p>
                Para exercer seus direitos, entre em contato pelo WhatsApp <strong>(51) 3451-6782</strong>
                {' '}ou pessoalmente em nossa unidade. Responderemos em até <strong>15 dias úteis</strong>.
              </p>
            </Section>

            <Section title="8. Cookies">
              <p>
                Nosso site pode utilizar cookies e tecnologias similares para:
              </p>
              <ul className="ml-5 list-disc space-y-2">
                <li><strong>Cookies essenciais:</strong> necessários para o funcionamento básico do site;</li>
                <li><strong>Cookies analíticos:</strong> para entender como os visitantes usam o site e melhorar a experiência.</li>
              </ul>
              <p>
                Você pode desativar cookies nas configurações do seu navegador. A desativação de
                cookies essenciais pode afetar o funcionamento do site.
              </p>
            </Section>

            <Section title="9. Menores de idade">
              <p>
                Nossos serviços são destinados a pessoas maiores de 18 anos. Não coletamos
                intencionalmente dados de menores de idade sem o consentimento dos responsáveis
                legais. Caso identifique esse tipo de situação, entre em contato para que possamos
                tomar as medidas cabíveis.
              </p>
            </Section>

            <Section title="10. Alterações nesta política">
              <p>
                Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças
                em nossas práticas ou na legislação aplicável. A versão mais recente estará sempre
                disponível nesta página, com a data da última atualização indicada no topo.
                Recomendamos que você revise este documento periodicamente.
              </p>
            </Section>

            <Section title="11. Contato e dúvidas">
              <p>
                Se tiver dúvidas, solicitações ou quiser exercer seus direitos relacionados à
                privacidade, entre em contato:
              </p>
              <div
                className="mt-4 rounded-[20px] p-6"
                style={{ background: 'linear-gradient(135deg, #fdf6ec, #fdf0db)', border: '1px solid rgba(200,169,107,0.25)' }}
              >
                <p className="font-semibold" style={{ color: '#1e1612' }}>MOROSSINO Estética Premium</p>
                <p className="mt-2 text-sm" style={{ color: '#4a3c34' }}>
                  Rua Nossa Senhora da Conceição, 876 — Centro, Sapucaia do Sul, RS<br />
                  WhatsApp: (51) 3451-6782<br />
                  Atendimento: terça a sábado, das 9h às 20h
                </p>
              </div>
            </Section>

            {/* Rodapé do documento */}
            <div
              className="mt-14 border-t pt-8 text-center text-xs"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-light)' }}
            >
              © {new Date().getFullYear()} MOROSSINO Estética Premium · Todos os direitos reservados<br />
              Este documento foi elaborado em conformidade com a Lei nº 13.709/2018 (LGPD)
            </div>
          </motion.div>
        </div>
      </Container>
    </motion.div>
  )
}
