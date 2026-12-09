import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, Building2, Database, Settings, Share2, Cookie, ShieldCheck, UserCheck, Archive, ExternalLink, RefreshCw, Mail } from "lucide-react";

interface PrivacyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const sectionIcons = [Building2, Database, Settings, Share2, Cookie, ShieldCheck, UserCheck, Archive, ExternalLink, RefreshCw, Mail];

const sections = [
  {
    title: "1. Quem Somos",
    content: (
      <>
        <p>A Finexis Software é uma empresa de tecnologia especializada no desenvolvimento de sistemas, plataformas digitais e soluções tecnológicas personalizadas para empresas que buscam automatizar processos, integrar operações e escalar seus negócios.</p>
        <p>Nosso site institucional pode ser acessado através do endereço: <strong>www.finexis.com.br</strong></p>
      </>
    ),
  },
  {
    title: "2. Dados que Podemos Coletar",
    content: (
      <>
        <p className="font-medium text-foreground">Dados fornecidos diretamente pelo usuário:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Nome</li>
          <li>E-mail</li>
          <li>Telefone</li>
          <li>Nome da empresa</li>
          <li>Cargo</li>
          <li>Informações enviadas através de formulários de contato</li>
        </ul>
        <p>Esses dados podem ser coletados quando o usuário preenche formulários no site, solicita contato comercial ou entra em contato por e-mail ou canais oficiais da empresa.</p>
        <p className="font-medium text-foreground">Dados coletados automaticamente:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Endereço IP</li>
          <li>Tipo de navegador</li>
          <li>Dispositivo utilizado</li>
          <li>Páginas acessadas</li>
          <li>Tempo de navegação</li>
          <li>Dados de cookies</li>
        </ul>
        <p>Essas informações ajudam a melhorar a experiência do usuário e o desempenho do site.</p>
      </>
    ),
  },
  {
    title: "3. Como Utilizamos os Dados",
    content: (
      <>
        <ul className="list-disc pl-5 space-y-1">
          <li>Responder solicitações e contatos realizados pelo usuário</li>
          <li>Apresentar informações sobre produtos e serviços da Finexis Software</li>
          <li>Melhorar a experiência de navegação no site</li>
          <li>Realizar análises estatísticas sobre o uso do site</li>
          <li>Enviar comunicações institucionais ou comerciais, quando autorizado</li>
          <li>Cumprir obrigações legais ou regulatórias</li>
        </ul>
        <p>A Finexis Software não utiliza dados pessoais para finalidades ilegais ou incompatíveis com esta política.</p>
      </>
    ),
  },
  {
    title: "4. Compartilhamento de Dados",
    content: (
      <>
        <p>A Finexis Software não vende, aluga ou comercializa dados pessoais. Os dados poderão ser compartilhados apenas quando necessário:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Com fornecedores ou parceiros tecnológicos que auxiliam na operação do site</li>
          <li>Para cumprimento de obrigações legais ou regulatórias</li>
          <li>Mediante solicitação de autoridades competentes</li>
        </ul>
        <p>Sempre que houver compartilhamento, buscamos garantir que os parceiros adotem padrões adequados de segurança e proteção de dados.</p>
      </>
    ),
  },
  {
    title: "5. Cookies e Tecnologias de Navegação",
    content: (
      <>
        <p>Nosso site pode utilizar cookies e tecnologias similares para melhorar a experiência do usuário e coletar informações sobre o comportamento de navegação.</p>
        <p>Cookies são pequenos arquivos armazenados no dispositivo do usuário que permitem:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Reconhecer preferências de navegação</li>
          <li>Analisar o uso do site</li>
          <li>Melhorar a performance das páginas</li>
        </ul>
        <p>O usuário pode gerenciar ou desativar cookies nas configurações do navegador.</p>
        <p>O Google Tag Manager centraliza as tags de análise e marketing. Antes de uma escolha, os sinais de análise, publicidade e personalização ficam negados para todos os visitantes. Cookies de hospedagem e segurança permanecem necessários.</p>
        <p>A análise interna da Finexis só envia eventos opcionais após autorização para análise. A contagem de visitas da hospedagem Lovable continua sem identificar o visitante; cliques dependem da permissão de análise.</p>
        <p>Google Analytics e Meta Pixel não são instalados diretamente nesta etapa. Quando configurados no gerenciador, poderão receber dados de navegação para análise, mensuração de campanhas e publicidade personalizada, apenas conforme as categorias autorizadas e as regras das respectivas tags. Não enviamos dados pessoais ou financeiros ao Data Layer.</p>
        <p>As preferências são salvas separadamente por finalidade no navegador, com data e versão do aviso. Uma aceitação dura até 365 dias; uma recusa é consultada novamente após 183 dias sem conceder autorização automaticamente. O sinal global de privacidade do navegador prevalece sobre uma aceitação.</p>
        <p>Use “Configurações de cookies” no rodapé para alterar ou revogar suas escolhas. A revogação interrompe novos eventos opcionais da análise interna e atualiza imediatamente os sinais das tags gerenciadas; não apaga dados já enviados. Tags externas devem ser configuradas no gerenciador para respeitar a recusa e a revogação.</p>
      </>
    ),
  },
  {
    title: "6. Segurança das Informações",
    content: (
      <>
        <p>A Finexis Software adota medidas técnicas e organizacionais para proteger os dados pessoais contra acesso não autorizado, alteração indevida, divulgação ou perda de informações.</p>
        <p>Embora adotemos boas práticas de segurança, nenhum sistema é totalmente livre de riscos. Por isso, recomendamos que os usuários também adotem medidas de proteção em seus dispositivos e conexões.</p>
      </>
    ),
  },
  {
    title: "7. Direitos dos Titulares de Dados",
    content: (
      <>
        <p>De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD), o titular dos dados possui direitos sobre suas informações pessoais, incluindo:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Confirmar a existência de tratamento de dados</li>
          <li>Acessar os dados pessoais armazenados</li>
          <li>Corrigir dados incompletos ou desatualizados</li>
          <li>Solicitar anonimização, bloqueio ou eliminação de dados</li>
          <li>Revogar consentimentos previamente concedidos</li>
        </ul>
        <p>Caso deseje exercer qualquer desses direitos, o titular poderá entrar em contato através do canal indicado nesta política.</p>
      </>
    ),
  },
  {
    title: "8. Armazenamento e Retenção de Dados",
    content: (
      <p>Os dados pessoais serão armazenados apenas pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por obrigações legais. Após esse período, os dados poderão ser eliminados ou anonimizados.</p>
    ),
  },
  {
    title: "9. Links para Sites de Terceiros",
    content: (
      <p>O site da Finexis Software pode conter links para sites externos. Esta Política de Privacidade se aplica apenas ao nosso site. Recomendamos que os usuários consultem as políticas de privacidade de sites de terceiros antes de fornecer qualquer informação.</p>
    ),
  },
  {
    title: "10. Alterações nesta Política",
    content: (
      <p>A Finexis Software poderá atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossos serviços, legislação ou práticas de tratamento de dados. Sempre que houver alterações relevantes, a nova versão será publicada em nosso site.</p>
    ),
  },
  {
    title: "11. Contato",
    content: (
      <p>Caso tenha dúvidas sobre esta Política de Privacidade ou sobre o tratamento de dados pessoais, entre em contato conosco através do e-mail: <strong>contato@finexis.com.br</strong></p>
    ),
  },
];

export const PrivacyContent = () => (
  <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
    {sections.map((section, i) => {
      const Icon = sectionIcons[i];
      return <section key={section.title} className="space-y-2">
        <div className="flex items-center gap-2 text-foreground">{Icon && <Icon className="w-4 h-4 text-primary" />}<h2 className="text-lg font-semibold">{section.title}</h2></div>
        <div className="space-y-2">{section.content}</div>
      </section>;
    })}
  </div>
);

const PrivacyModal = ({ open, onOpenChange }: PrivacyModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 bg-card border-border">
        <ScrollArea className="max-h-[85vh] p-6">
          <DialogHeader className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-bold text-foreground">Políticas de Privacidade</DialogTitle>
            </div>
          </DialogHeader>

          <PrivacyContent />
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default PrivacyModal;
