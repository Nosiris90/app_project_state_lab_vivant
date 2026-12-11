import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {Presentation,PresentationFile} from 'file:///C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs';
import {defineLayoutSlot,fillLayoutSlot,addSlideNumber} from 'file:///C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1208.11412/skills/presentations/container_tools/native_layout_slots.mjs';
import {makeSpeakerNotesParagraphs,finalizePresentation} from 'file:///C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1208.11412/skills/presentations/container_tools/artifact_tool_utils.mjs';
const out=path.dirname(fileURLToPath(import.meta.url)),work=path.join(out,'_work');await fs.mkdir(work,{recursive:true});await fs.mkdir(path.join(out,'powerpoint'),{recursive:true});

process.env.RUNTIME_NODE_MODULES='C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules';
const candidate=path.join(work,'candidate.pptx');
const skill='C:/Users/Admin/.codex/plugins/cache/openai-primary-runtime/presentations/26.1208.11412/skills/presentations';
console.log(await finalizePresentation({workspaceDir:out,candidatePath:candidate,finalPath:path.join(out,'powerpoint','Rapport_tests_Lab_vivant_TVC22.pptx'),pythonExecutable:'C:/Users/Admin/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',integrityValidatorPath:path.join(skill,'container_tools/inspect_presentation_package_integrity.py'),layoutValidatorPath:path.join(skill,'container_tools/inspect_presentation_layout_geometry.py'),layoutArgs:['--expected-slide-size-emu','12192000,6858000','--validate-bullet-geometry'],fontPolicy:{basis:'design',families:['Arial']},verifyArtifactToolImport:true,receiptPath:path.join(work,'validation.json')}));

