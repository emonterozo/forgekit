import { readFile, writeFile } from 'node:fs/promises';

import { log } from '@clack/prompts';

export async function setupLintRules() {
  log.step('Configuring lint rules...');

  const path = 'analysis_options.yaml';

  const rules = `    # ==========================================
    # Code Quality
    # ==========================================
    always_declare_return_types: true
    avoid_print: true
    avoid_dynamic_calls: true
    avoid_unused_constructor_parameters: true
    avoid_void_async: true
    control_flow_in_finally: true
    discarded_futures: true
    empty_catches: true
    no_duplicate_case_values: true

    # ==========================================
    # Type Safety
    # ==========================================
    avoid_types_as_parameter_names: true

    # ==========================================
    # Best Practices
    # ==========================================
    cancel_subscriptions: true
    prefer_final_fields: true
    prefer_final_in_for_each: true
    prefer_final_locals: true
    prefer_if_null_operators: true
    unnecessary_lambdas: true
    unawaited_futures: true
    use_build_context_synchronously: true

    # ==========================================
    # Flutter
    # ==========================================
    no_logic_in_create_state: true
    sized_box_for_whitespace: true
    use_colored_box: true
    use_decorated_box: true
    use_key_in_widget_constructors: true
    use_super_parameters: true

    # ==========================================
    # Consistent Style
    # ==========================================
    directives_ordering: true
    prefer_single_quotes: true
    require_trailing_commas: true
    sort_child_properties_last: true\n`;

  const content = await readFile(path, 'utf8');

  if (!/^linter:\s*$/m.test(content)) {
    throw new Error('linter section not found in analysis_options.yaml');
  }

  if (!/^\s{2}rules:\s*$/m.test(content)) {
    throw new Error('linter.rules section not found in analysis_options.yaml');
  }

  if (!content.includes('always_declare_return_types:')) {
    const updated = content.replace(/^(\s{2}rules:\s*)$/m, `$1\n${rules}`);

    await writeFile(path, updated);
  }

  log.success('Lint rules configured successfully.');
}
