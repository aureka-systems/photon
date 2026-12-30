// ignore_for_file: avoid_print

import 'dart:convert';
import 'dart:io';

/// Puts the brand name from branding/brand.json into the generated translations.
void main() async {
  final brand = json.decode(await File('../branding/brand.json').readAsString()) as Map<String, dynamic>;
  final name = (brand['name'] as String).replaceAllMapped(RegExp(r'''['"$]'''), (match) => '\\${match[0]}');
  final possessive = name.endsWith('s') ? '$name’' : '${name}s';
  final output = File('lib/generated/codegen_loader.g.dart');
  final content = (await output.readAsString())
      .replaceAll(RegExp(r"Immich(\\'|’|')?s\b"), possessive)
      .replaceAll('Immich', name);
  await output.writeAsString(content);
  print('Applied brand to ${output.path}');
}
