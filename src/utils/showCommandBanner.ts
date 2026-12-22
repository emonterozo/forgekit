import figlet from 'figlet';
import pc from 'picocolors';

export function showCommandBanner(): void {
  console.log(
    pc.cyan(
      figlet.textSync('FORGEKIT', {
        font: 'ANSI Shadow',
        horizontalLayout: 'default',
      }),
    ),
  );

  console.log(pc.gray('A CLI for bootstrapping and standardizing development projects.\n'));
}
