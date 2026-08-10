document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // NAVEGACIÓN LOBBY → ACTIVIDAD → LOBBY
    // ==========================================
    const lobby = document.getElementById('activities-lobby');
    const details = document.querySelectorAll('.act-detail');

    function showLobby() {
        if (lobby) lobby.style.display = 'block';
        details.forEach(d => d.style.display = 'none');
        // Scroll to top of content view
        const view = document.getElementById('activities-view');
        if (view) view.scrollTop = 0;
    }

    function showDetail(targetId) {
        if (lobby) lobby.style.display = 'none';
        details.forEach(d => d.style.display = 'none');
        const target = document.getElementById(targetId);
        if (target) target.style.display = 'block';
        const view = document.getElementById('activities-view');
        if (view) view.scrollTop = 0;
    }

    // Go-to-activity buttons
    document.querySelectorAll('.go-to-activity').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            showDetail(targetId);
            // Init matching if opening that activity
            if (targetId === 'act-detail-2') initMatchGame();
        });
    });

    // Back-to-lobby buttons
    document.querySelectorAll('.back-to-lobby').forEach(btn => {
        btn.addEventListener('click', showLobby);
    });

    // ==========================================
    // ACTIVIDAD 1: TEST DE AUTOEVALUACIÓN
    // ==========================================
    // ==========================================
    // ACTIVIDAD 1: TEST DE AUTOEVALUACIÓN (2 Rondas, 10 preguntas c/u)
    // ==========================================
    const allTestRounds = [
        // RONDA 1: Secciones 1, 2 y 3
        [
            {
                q: "¿Qué tarea es propia de la POSTINSTALACIÓN del sistema operativo?",
                options: [
                    { text: "Crear particiones en el disco duro", correct: false },
                    { text: "Instalar los controladores (drivers) del hardware", correct: true },
                    { text: "Formatear el disco duro", correct: false }
                ],
                explanation: "La postinstalación incluye: instalar drivers, configurar usuarios, activar el SO, instalar actualizaciones y el software necesario. Formatear y particionar son pasos PREVIOS a la instalación. (Sección 1)"
            },
            {
                q: "¿Qué tipo de formateo verifica físicamente todos los sectores del disco buscando errores?",
                options: [
                    { text: "Formateo rápido (alto nivel)", correct: false },
                    { text: "Formateo completo (bajo nivel)", correct: true },
                    { text: "Particionamiento GPT", correct: false }
                ],
                explanation: "El formateo completo (bajo nivel) escribe y verifica cada sector del disco para detectar sectores dañados. El formateo rápido solo elimina la tabla de acceso sin comprobar físicamente el disco. (Sección 2)"
            },
            {
                q: "¿Cuántas particiones PRIMARIAS permite el esquema MBR como máximo?",
                options: [
                    { text: "2 particiones", correct: false },
                    { text: "4 particiones", correct: true },
                    { text: "8 particiones", correct: false }
                ],
                explanation: "El MBR (Master Boot Record) solo admite 4 particiones primarias. Para crear más divisiones, se usa una partición extendida que contiene unidades lógicas adicionales. (Sección 2)"
            },
            {
                q: "¿Qué esquema de particionamiento moderno supera el límite de 2TB del MBR?",
                options: [
                    { text: "FAT32", correct: false },
                    { text: "GPT (GUID Partition Table)", correct: true },
                    { text: "NTFS", correct: false }
                ],
                explanation: "GPT (GUID Partition Table) es el sucesor del MBR: no tiene límite práctico de tamaño ni de número de particiones. Es obligatorio para discos de más de 2TB y para sistemas con UEFI. (Sección 2)"
            },
            {
                q: "¿Qué sistema de archivos es el estándar moderno en Windows con soporte de permisos y cifrado?",
                options: [
                    { text: "FAT32", correct: false },
                    { text: "exFAT", correct: false },
                    { text: "NTFS", correct: true }
                ],
                explanation: "NTFS (New Technology File System) es el sistema de archivos predeterminado en Windows desde XP, con soporte de seguridad por permisos, cifrado EFS, cuotas de disco y registros de cambios. (Sección 2)"
            },
            {
                q: "¿Qué tipo de partición actúa como CONTENEDOR para crear unidades lógicas adicionales en MBR?",
                options: [
                    { text: "Partición primaria", correct: false },
                    { text: "Partición extendida", correct: true },
                    { text: "Partición de arranque", correct: false }
                ],
                explanation: "La partición extendida es un contenedor especial (solo puede haber una por disco MBR) que permite superar el límite de 4 particiones primarias creando unidades lógicas dentro de ella. (Sección 2)"
            },
            {
                q: "¿Qué herramienta de código abierto se utiliza habitualmente para crear imágenes de disco?",
                options: [
                    { text: "Windows Update", correct: false },
                    { text: "Clonezilla", correct: true },
                    { text: "EaseUS Partition Master", correct: false }
                ],
                explanation: "Clonezilla es una herramienta libre y gratuita especializada en la creación de imágenes de disco y clonación de particiones. Es ampliamente usada en entornos profesionales y educativos. (Sección 3)"
            },
            {
                q: "¿Qué proceso consiste en crear una réplica byte a byte del contenido de un disco?",
                options: [
                    { text: "Formateo", correct: false },
                    { text: "Particionamiento", correct: false },
                    { text: "Clonación", correct: true }
                ],
                explanation: "La clonación copia el disco completo a otro soporte de forma idéntica (sector a sector), incluyendo el sistema de archivos, datos y el sector de arranque, sin ninguna pérdida. (Sección 3)"
            },
            {
                q: "¿Cuál es la diferencia principal entre una IMAGEN de disco y una COPIA de seguridad?",
                options: [
                    { text: "Son exactamente lo mismo", correct: false },
                    { text: "La imagen captura el estado completo del disco incluido el SO", correct: true },
                    { text: "La copia de seguridad es más rápida de restaurar siempre", correct: false }
                ],
                explanation: "Una imagen de disco captura el estado completo del sistema (SO + configuración + archivos). Una copia de seguridad tradicional suele proteger solo los datos del usuario, sin incluir el sistema operativo. (Sección 3)"
            },
            {
                q: "¿Qué tipo de formateo elimina la tabla de acceso pero NO borra los datos físicamente del disco?",
                options: [
                    { text: "Formateo completo (bajo nivel)", correct: false },
                    { text: "Formateo rápido (alto nivel)", correct: true },
                    { text: "Desfragmentación", correct: false }
                ],
                explanation: "El formateo rápido (o lógico/alto nivel) elimina la tabla de asignación de archivos, marcando el espacio como 'libre'. Los datos físicos permanecen en el disco y podrían recuperarse con herramientas especializadas. (Sección 2)"
            }
        ],
        // RONDA 2: Secciones 4 y 5
        [
            {
                q: "¿Qué tipo de copia de seguridad guarda ABSOLUTAMENTE todos los datos del sistema cada vez?",
                options: [
                    { text: "Copia incremental", correct: false },
                    { text: "Copia diferencial", correct: false },
                    { text: "Copia completa", correct: true }
                ],
                explanation: "La copia completa realiza una copia de TODOS los archivos del sistema en cada ejecución. Es la más lenta y ocupa más espacio, pero la restauración es la más sencilla y rápida. (Sección 4)"
            },
            {
                q: "¿Qué copia guarda solo los cambios desde la ÚLTIMA copia realizada (sea del tipo que sea)?",
                options: [
                    { text: "Copia completa", correct: false },
                    { text: "Copia incremental", correct: true },
                    { text: "Copia diferencial", correct: false }
                ],
                explanation: "La copia incremental guarda únicamente los archivos modificados desde la ÚLTIMA copia realizada (completa o incremental anterior). Ocupa menos espacio pero la restauración requiere encadenar todas las copias incrementales. (Sección 4)"
            },
            {
                q: "¿Qué copia acumula TODOS los cambios desde la última copia COMPLETA?",
                options: [
                    { text: "Copia incremental", correct: false },
                    { text: "Copia completa", correct: false },
                    { text: "Copia diferencial", correct: true }
                ],
                explanation: "La copia diferencial guarda todos los cambios desde la última copia COMPLETA. A diferencia de la incremental, no depende de copias anteriores del mismo tipo, lo que hace la restauración más rápida. (Sección 4)"
            },
            {
                q: "¿Qué nivel de RAID ofrece la MAYOR velocidad pero NO tiene ninguna tolerancia a fallos?",
                options: [
                    { text: "RAID 1", correct: false },
                    { text: "RAID 0", correct: true },
                    { text: "RAID 5", correct: false }
                ],
                explanation: "El RAID 0 (Striping/División) divide los datos entre dos o más discos para maximizar el rendimiento. Si CUALQUIER disco falla, se pierden TODOS los datos del conjunto. No hay redundancia. (Sección 5)"
            },
            {
                q: "¿Qué nivel de RAID crea una copia exacta (espejo) de los datos en dos o más discos?",
                options: [
                    { text: "RAID 0", correct: false },
                    { text: "RAID 1", correct: true },
                    { text: "RAID 5", correct: false }
                ],
                explanation: "El RAID 1 (Mirroring/Espejo) duplica los datos en dos discos simultáneamente. Si un disco falla, el sistema sigue funcionando con el otro sin pérdida de datos. Es el nivel más básico de tolerancia a fallos. (Sección 5)"
            },
            {
                q: "¿Cuántos discos mínimo necesita el RAID 5 para funcionar?",
                options: [
                    { text: "2 discos", correct: false },
                    { text: "3 discos", correct: true },
                    { text: "4 discos", correct: false }
                ],
                explanation: "El RAID 5 requiere al menos 3 discos. Distribuye los datos y la información de PARIDAD entre todos los discos. Si un disco falla, los datos pueden reconstruirse usando la paridad de los discos restantes. (Sección 5)"
            },
            {
                q: "¿Qué nivel de RAID combina las ventajas del espejo (RAID 1) y la división (RAID 0)?",
                options: [
                    { text: "RAID 5", correct: false },
                    { text: "RAID 6", correct: false },
                    { text: "RAID 10", correct: true }
                ],
                explanation: "El RAID 10 (1+0) primero crea espejos en pares de discos (RAID 1) y luego divide los datos entre esos pares (RAID 0). Ofrece alta velocidad + alta tolerancia a fallos. Requiere mínimo 4 discos. (Sección 5)"
            },
            {
                q: "¿Qué significa 'PARIDAD' en el contexto del RAID 5?",
                options: [
                    { text: "Una copia exacta de todos los datos en otro disco", correct: false },
                    { text: "Información calculada que permite reconstruir datos si un disco falla", correct: true },
                    { text: "La velocidad de transferencia entre los discos", correct: false }
                ],
                explanation: "La paridad en RAID 5 es información matemática (calculada con XOR) derivada de los datos, distribuida entre todos los discos. Si un disco falla, se usa esta información para reconstruir los datos perdidos. (Sección 5)"
            },
            {
                q: "¿Qué ventaja principal tiene el RAID por HARDWARE sobre el RAID por SOFTWARE?",
                options: [
                    { text: "Es más económico de implementar", correct: false },
                    { text: "No consume recursos del procesador principal del sistema", correct: true },
                    { text: "Es más fácil de configurar para el usuario", correct: false }
                ],
                explanation: "El RAID por hardware usa una tarjeta controladora con su propio procesador dedicado (independiente de la CPU principal). El RAID por software sí consume recursos del procesador del sistema, reduciendo el rendimiento general. (Sección 5)"
            },
            {
                q: "¿Cuál es el objetivo principal de realizar copias de seguridad periódicas?",
                options: [
                    { text: "Aumentar la velocidad de acceso al disco", correct: false },
                    { text: "Liberar espacio en el disco duro principal", correct: false },
                    { text: "Proteger los datos ante pérdidas o fallos del sistema", correct: true }
                ],
                explanation: "Las copias de seguridad (backup) garantizan que, ante cualquier desastre (fallo de hardware, borrado accidental, ransomware, incendio...), podamos recuperar nuestros datos y volver a la normalidad. (Sección 4)"
            }
        ],
        // RONDA 3: Mantenimiento Avanzado y SSDs
        [
            {
                q: "¿Qué función tiene el comando TRIM en las unidades SSD?",
                options: [
                    { text: "Desfragmentar los bloques del disco", correct: false },
                    { text: "Indicar al disco qué bloques ya no contienen datos válidos para optimizar el borrado", correct: true },
                    { text: "Aumentar el voltaje del disco para mayor velocidad", correct: false }
                ],
                explanation: "TRIM permite que el SO informe al SSD qué bloques de datos ya no se usan (por ejemplo, al borrar archivos). Esto permite que el controlador del SSD realice la limpieza de forma eficiente y mantenga la velocidad de escritura."
            },
            {
                q: "¿Por qué NO se deben desfragmentar las unidades SSD?",
                options: [
                    { text: "Porque el proceso es demasiado rápido y no sirve de nada", correct: false },
                    { text: "Porque reduce la vida útil del disco sin mejorar el rendimiento", correct: true },
                    { text: "Porque Windows lo prohíbe automáticamente", correct: false }
                ],
                explanation: "La desfragmentación mueve archivos para que sean contiguos. En un SSD, el tiempo de acceso es casi instantáneo en cualquier posición, por lo que mover datos solo consume ciclos de escritura innecesarios, acortando su vida útil."
            },
            {
                q: "¿Qué esquema de particionamiento es OBLIGATORIO para usar el modo de arranque seguro (Secure Boot)?",
                options: [
                    { text: "MBR", correct: false },
                    { text: "GPT", correct: true },
                    { text: "FAT32", correct: false }
                ],
                explanation: "Secure Boot es una característica de la interfaz UEFI. Para que UEFI funcione correctamente con todas sus funciones de seguridad, el disco debe estar inicializado como GPT (GUID Partition Table)."
            },
            {
                q: "¿Qué nivel de RAID requiere al menos 4 discos y tolera el fallo de hasta 2 discos?",
                options: [
                    { text: "RAID 5", correct: false },
                    { text: "RAID 6", correct: true },
                    { text: "RAID 0", correct: false }
                ],
                explanation: "El RAID 6 es similar al RAID 5 pero utiliza una DOBLE paridad distribuida. Esto le permite sobrevivir incluso si fallan dos discos del conjunto simultáneamente."
            },
            {
                q: "¿Cuál es la regla de oro '3-2-1' para las copias de seguridad?",
                options: [
                    { text: "3 discos, 2 ordenadores, 1 nube", correct: false },
                    { text: "3 copias, 2 soportes diferentes, 1 copia fuera de la ubicación principal", correct: true },
                    { text: "3 gigas, 2 horas, 1 pendrive", correct: false }
                ],
                explanation: "La regla 3-2-1 consiste en tener: 3 copias de tus datos (original + 2 backups), en 2 soportes distintos (disco externo, NAS, nube) y 1 de ellas fuera de tu casa u oficina (off-site)."
            },
            {
                q: "¿Qué sistema de archivos es el más común en las distribuciones actuales de Linux?",
                options: [
                    { text: "ext4", correct: true },
                    { text: "NTFS", correct: false },
                    { text: "HFS+", correct: false }
                ],
                explanation: "Aunque Linux puede leer y escribir en muchos sistemas, 'ext4' (Fourth Extended Filesystem) es el estándar por defecto por su fiabilidad y rendimiento en la mayoría de distribuciones."
            },
            {
                q: "¿Qué herramienta de Windows permite gestionar particiones desde la línea de comandos?",
                options: [
                    { text: "fdisk", correct: false },
                    { text: "diskpart", correct: true },
                    { text: "chkdsk", correct: false }
                ],
                explanation: "Diskpart es un potente intérprete de comandos incluido en Windows que permite gestionar discos, particiones y volúmenes con total control."
            },
            {
                q: "¿Qué es una partición de RECOPERACIÓN (Recovery Partition)?",
                options: [
                    { text: "Una partición donde se guardan los virus borrados", correct: false },
                    { text: "Una sección oculta del disco con las herramientas para restaurar el SO de fábrica", correct: true },
                    { text: "Un espacio para guardar archivos personales", correct: false }
                ],
                explanation: "Los fabricantes suelen incluir esta partición oculta para que el usuario pueda reinstalar o reparar el sistema operativo original sin necesidad de DVDs o pendrives externos."
            },
            {
                q: "¿Qué tecnología permite que el ordenador arranque el SO desde un servidor en la red local?",
                options: [
                    { text: "PXE (Preboot Execution Environment)", correct: true },
                    { text: "BIOS Legacy", correct: false },
                    { text: "RAID 10", correct: false }
                ],
                explanation: "PXE permite que un equipo sin sistema operativo en su disco local pueda cargar una imagen de arranque (como una instalación de Windows o una live de Linux) a través de la tarjeta de red desde un servidor central."
            },
            {
                q: "¿Qué ocurre si intentamos instalar un SO de 64 bits en un procesador que solo soporta 32 bits?",
                options: [
                    { text: "Funciona pero más lento", correct: false },
                    { text: "La instalación no permitirá continuar por incompatibilidad de arquitectura", correct: true },
                    { text: "Se borran todos los datos del disco automáticamente", correct: false }
                ],
                explanation: "Los procesadores de 32 bits (x86) no pueden ejecutar instrucciones de 64 bits (x64). Por tanto, el instalador detectará la arquitectura y detendrá el proceso de inmediato."
            }
        ]
    ];

    let currentTestRound = 0;
    let testChecked = false;

    const testContainer = document.getElementById('test-container');
    const btnCheckTest = document.getElementById('btn-check-test');
    const testResult = document.getElementById('test-result');
    const btnPrintTest = document.getElementById('btn-print-test');
    const btnNextRoundTest = document.getElementById('btn-next-round-test');

    function renderTest() {
        if (!testContainer) return;
        testContainer.innerHTML = '';
        testChecked = false;
        testResult.textContent = '';
        testResult.className = 'result-msg';
        
        if (btnPrintTest) btnPrintTest.style.display = 'none';
        if (btnNextRoundTest) btnNextRoundTest.style.display = 'none';
        if (btnCheckTest) {
            btnCheckTest.style.display = 'inline-block';
            btnCheckTest.textContent = `Corregir Test (Ronda ${currentTestRound + 1}/${allTestRounds.length})`;
        }

        const roundData = allTestRounds[currentTestRound];

        roundData.forEach((item, index) => {
            const qDiv = document.createElement('div');
            qDiv.className = 'test-question';
            qDiv.dataset.index = index;

            const qTitle = document.createElement('h4');
            qTitle.textContent = `${index + 1}. ${item.q}`;
            qDiv.appendChild(qTitle);

            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'test-options';

            item.options.forEach((opt, optIdx) => {
                const label = document.createElement('label');
                label.className = 'test-option-label';

                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = `question${index}`;
                radio.value = String(opt.correct);
                radio.dataset.text = opt.text;

                label.appendChild(radio);
                label.appendChild(document.createTextNode(opt.text));
                optionsDiv.appendChild(label);
            });

            qDiv.appendChild(optionsDiv);
            testContainer.appendChild(qDiv);
        });
    }

    function checkTest() {
        if (testChecked) return;
        testChecked = true;

        let score = 0;
        const roundData = allTestRounds[currentTestRound];
        const questions = testContainer.querySelectorAll('.test-question');

        questions.forEach((qEl, idx) => {
            const item = roundData[idx];
            const checked = qEl.querySelector('input[type="radio"]:checked');
            const labels = qEl.querySelectorAll('.test-option-label');

            // Highlight correct and incorrect
            labels.forEach(l => {
                l.classList.remove('correct', 'incorrect');
                const input = l.querySelector('input');
                if (input.value === 'true') l.classList.add('correct');
            });

            if (checked) {
                if (checked.value === 'true') {
                    score++;
                } else {
                    checked.parentElement.classList.add('incorrect');
                    // Show explanation
                    const expEl = document.createElement('div');
                    expEl.className = 'test-explanation';
                    expEl.innerHTML = `💡 <strong>¿Por qué?</strong> ${item.explanation}`;
                    qEl.appendChild(expEl);
                }
            } else {
                // No answer — show explanation
                const expEl = document.createElement('div');
                expEl.className = 'test-explanation';
                expEl.innerHTML = `💡 <strong>Sin respuesta.</strong> ${item.explanation}`;
                qEl.appendChild(expEl);
            }

            // Disable all radios
            qEl.querySelectorAll('input[type="radio"]').forEach(r => r.disabled = true);
        });

        const total = roundData.length;
        const isLast = currentTestRound === allTestRounds.length - 1;
        testResult.textContent = `Puntuación: ${score} / ${total}`;
        testResult.className = 'result-msg ' + (score === total ? 'success-msg' : 'error-msg');

        if (btnCheckTest) btnCheckTest.style.display = 'none';
        if (btnPrintTest) btnPrintTest.style.display = 'inline-block';
        
        if (!isLast) {
            if (btnNextRoundTest) btnNextRoundTest.style.display = 'inline-block';
        } else {
            if (score === total) {
                testResult.textContent = `🏆 ¡Perfecto! Has superado todas las rondas (${allTestRounds.length}) del test.`;
            } else {
                testResult.textContent += ` - ¡Has terminado todas las rondas!`;
            }
        }
    }

    if (btnCheckTest) btnCheckTest.addEventListener('click', checkTest);
    
    if (btnNextRoundTest) {
        btnNextRoundTest.addEventListener('click', () => {
            currentTestRound++;
            renderTest();
        });
    }

    if (btnPrintTest) {
        btnPrintTest.addEventListener('click', () => {
            const roundData = allTestRounds[currentTestRound];
            const questions = testContainer.querySelectorAll('.test-question');
            
            // Create a temporary container for PDF content
            const element = document.createElement('div');
            // Remove padding from the container itself to avoid double margins with html2pdf options
            element.style.width = '100%';
            element.style.color = '#1e293b';
            element.style.fontFamily = 'Arial, sans-serif';
            element.style.padding = '0'; 
            
            let htmlContent = `
                <div style="padding: 20px; border-bottom: 2px solid #166534; margin-bottom: 20px;">
                    <h1 style="color: #166534; margin: 0; font-size: 22px;">📝 Resultados del Test - Unidad 10</h1>
                    <p style="color: #64748b; margin: 8px 0 0 0; font-size: 13px;">
                        <strong>Ronda:</strong> ${currentTestRound + 1} de ${allTestRounds.length} | 
                        <strong>Fecha:</strong> ${new Date().toLocaleString('es-ES')}
                    </p>
                </div>
                <div style="margin: 0 20px 30px 20px; background: #f0fdf4; border: 2px solid #22c55e; padding: 15px; border-radius: 10px; font-size: 18px; font-weight: bold; text-align: center; color: #166534;">
                    ${testResult.textContent}
                </div>`;

            questions.forEach((qEl, idx) => {
                const item = roundData[idx];
                const checkedRadio = qEl.querySelector('input[type="radio"]:checked');
                const selectedText = checkedRadio ? checkedRadio.dataset.text : null;

                // page-break-inside: avoid is crucial here
                htmlContent += `<div style="margin: 0 20px 20px 20px; padding: 15px; border: 1px solid #e2e8f0; border-radius: 8px; page-break-inside: avoid;">
                    <h3 style="font-size: 15px; margin: 0 0 10px 0; color: #1e293b;">${idx + 1}. ${item.q}</h3>`;
                
                item.options.forEach(opt => {
                    let style = "padding: 6px 10px; margin: 4px 0; border-radius: 5px; font-size: 13px; border: 1px solid #f1f5f9;";
                    let icon = '○';
                    
                    if (opt.correct) {
                        style += "background: #dcfce7; border-color: #22c55e; color: #166534; font-weight: bold;";
                        icon = '✅';
                    } else if (selectedText === opt.text) {
                        style += "background: #fee2e2; border-color: #ef4444; color: #991b1b;";
                        icon = '❌';
                    }
                    
                    htmlContent += `<div style="${style}">${icon} ${opt.text}</div>`;
                });

                htmlContent += `<div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 8px 12px; margin-top: 10px; font-size: 12px; color: #92400e; border-radius: 0 4px 4px 0;">
                    💡 <strong>Explicación:</strong> ${item.explanation}
                </div></div>`;
            });

            htmlContent += `<div style="text-align:center; margin: 20px; color:#94a3b8; font-size:10px; border-top: 1px solid #f1f5f9; padding-top: 10px;">
                Generado por el Proyecto de Aules - IES Hort de Feliu
            </div>`;

            element.innerHTML = htmlContent;

            // PDF Options
            const opt = {
                margin:       [10, 0, 10, 0], // Reduced horizontal margins to use container padding
                filename:     `Resultados_Test_Unidad10_Ronda${currentTestRound + 1}.pdf`,
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true, logging: false, scrollY: 0 },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
                pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] } // Extra protection for breaking
            };

            // New loading state for the button
            const originalText = btnPrintTest.innerHTML;
            btnPrintTest.innerHTML = '⌛ Generando...';
            btnPrintTest.disabled = true;

            // Generate and save
            html2pdf().set(opt).from(element).save().then(() => {
                btnPrintTest.innerHTML = originalText;
                btnPrintTest.disabled = false;
            });

        });
    }

    renderTest();


    // ==========================================
    // ACTIVIDAD 2: EMPAREJAR CONCEPTOS (5 Rondas)
    // ==========================================
    const allMatchRounds = [
        // Ronda 1: Particionamiento
        [
            { id: 1, term: "MBR", def: "Esquema antiguo de particiones (máx. 4 primarias, 2TB)." },
            { id: 2, term: "GPT", def: "Esquema moderno que supera los límites de tamaño de MBR." },
            { id: 3, term: "Partición primaria", def: "Contiene el SO. Puede marcarse como activa para arrancar." },
            { id: 4, term: "Partición extendida", def: "Contenedor especial que permite crear unidades lógicas adicionales." }
        ],
        // Ronda 2: Sistemas de archivos y formateo
        [
            { id: 1, term: "NTFS", def: "Sistema de archivos de Windows con soporte de seguridad y cifrado." },
            { id: 2, term: "FAT32", def: "Sistema de archivos antiguo compatible con casi todos los dispositivos." },
            { id: 3, term: "Formateo rápido", def: "Elimina la tabla de acceso sin borrar los datos físicamente." },
            { id: 4, term: "Formateo completo", def: "Borra y verifica sector a sector toda la superficie del disco." }
        ],
        // Ronda 3: Imágenes de disco
        [
            { id: 1, term: "Clonezilla", def: "Software libre para crear y restaurar imágenes de disco." },
            { id: 2, term: "Imagen de disco", def: "Copia exacta del contenido completo de un disco o partición." },
            { id: 3, term: "Clonación", def: "Proceso de copiar un disco a otro de forma idéntica." },
            { id: 4, term: "Restauración", def: "Proceso de recuperar un sistema desde una imagen guardada." }
        ],
        // Ronda 4: Copias de seguridad
        [
            { id: 1, term: "Copia completa", def: "Copia de TODOS los datos del sistema cada vez que se realiza." },
            { id: 2, term: "Copia incremental", def: "Guarda solo los cambios desde la última copia (completa o incremental)." },
            { id: 3, term: "Copia diferencial", def: "Guarda los cambios acumulados desde la última copia completa." },
            { id: 4, term: "Cloud Computing", def: "Almacenamiento de copias en la nube: más accesible y seguro." }
        ],
        // Ronda 5: Sistemas RAID
        [
            { id: 1, term: "RAID 0", def: "Distribuye datos entre discos. Máxima velocidad, sin tolerancia a fallos." },
            { id: 2, term: "RAID 1", def: "Espejo de discos. Si uno falla, el otro sigue funcionando." },
            { id: 3, term: "RAID 5", def: "Paridad distribuida. Necesita mínimo 3 discos. Equilibrio total." },
            { id: 4, term: "RAID 10", def: "Combina espejo y división. Alta velocidad + alta seguridad. Mín. 4 discos." }
        ]
    ];

    let currentRound = 0;

    const termsContainer = document.getElementById('match-terms');
    const defsContainer = document.getElementById('match-defs');
    const btnResetMatch = document.getElementById('btn-reset-match');
    const matchResult = document.getElementById('match-result');

    let selectedTerm = null;
    let selectedDef = null;
    let matchesFound = 0;

    function initMatchGame() {
        if (!termsContainer || !defsContainer) return;

        const matchData = allMatchRounds[currentRound];

        termsContainer.innerHTML = '';
        defsContainer.innerHTML = '';
        matchResult.textContent = '';
        matchesFound = 0;
        selectedTerm = null;
        selectedDef = null;

        // Update button label and round counter
        const roundTotal = allMatchRounds.length;
        btnResetMatch.textContent = `🔄 Ronda ${currentRound + 1}/${roundTotal} — Cambiar conceptos`;

        // Shuffle arrays
        const terms = [...matchData].sort(() => Math.random() - 0.5);
        const defs = [...matchData].sort(() => Math.random() - 0.5);

        terms.forEach(item => {
            const div = document.createElement('div');
            div.className = 'match-item term';
            div.textContent = item.term;
            div.dataset.id = item.id;
            div.addEventListener('click', () => handleMatchClick(div, 'term'));
            termsContainer.appendChild(div);
        });

        defs.forEach(item => {
            const div = document.createElement('div');
            div.className = 'match-item def';
            div.textContent = item.def;
            div.dataset.id = item.id;
            div.addEventListener('click', () => handleMatchClick(div, 'def'));
            defsContainer.appendChild(div);
        });
    }

    function handleMatchClick(element, type) {
        if (element.classList.contains('matched')) return;

        const column = type === 'term' ? termsContainer : defsContainer;
        column.querySelectorAll('.match-item').forEach(el => el.classList.remove('selected', 'error'));

        element.classList.add('selected');

        if (type === 'term') selectedTerm = element;
        if (type === 'def') selectedDef = element;

        if (selectedTerm && selectedDef) {
            checkMatch();
        }
    }

    function checkMatch() {
        const id1 = selectedTerm.dataset.id;
        const id2 = selectedDef.dataset.id;

        if (id1 === id2) {
            selectedTerm.classList.remove('selected');
            selectedDef.classList.remove('selected');
            selectedTerm.classList.add('matched');
            selectedDef.classList.add('matched');
            matchesFound++;

            const matchData = allMatchRounds[currentRound];
            if (matchesFound === matchData.length) {
                const isLastRound = currentRound === allMatchRounds.length - 1;
                if (isLastRound) {
                    matchResult.textContent = "🏆 ¡Has completado las 5 rondas! ¡Eres un experto!";
                } else {
                    matchResult.textContent = `✅ ¡Ronda ${currentRound + 1} completada! Pulsa el botón para la siguiente.`;
                }
                matchResult.className = "result-msg success-msg";
            }
        } else {
            const t = selectedTerm;
            const d = selectedDef;
            t.classList.remove('selected');
            d.classList.remove('selected');
            t.classList.add('error');
            d.classList.add('error');

            setTimeout(() => {
                t.classList.remove('error');
                d.classList.remove('error');
            }, 500);
        }

        selectedTerm = null;
        selectedDef = null;
    }

    if (btnResetMatch) {
        btnResetMatch.addEventListener('click', () => {
            currentRound = (currentRound + 1) % allMatchRounds.length;
            initMatchGame();
        });
    }
    initMatchGame();


    // ==========================================
    // ACTIVIDAD 3: COMPLETAR FRASES (4 Rondas)
    // ==========================================
    const allFillRounds = [
        {
            title: "Ronda 1: Particionamiento",
            text: "Dividir un disco en secciones se llama [1]. El esquema de particiones moderno es [2], mientras que el antiguo es [3]. Cada división recibe el nombre de [4] y puede contener un [5] de archivos.",
            options: {
                "1": ["formateo", "particionamiento", "clonación"],
                "2": ["MBR", "GPT", "NTFS"],
                "3": ["GPT", "UEFI", "MBR"],
                "4": ["sector", "partición", "clúster"],
                "5": ["sistema", "archivo", "registro"]
            },
            answers: { "1": "particionamiento", "2": "GPT", "3": "MBR", "4": "partición", "5": "sistema" }
        },
        {
            title: "Ronda 2: Sistemas de archivos y formateo",
            text: "El sistema de archivos [1] es el estándar moderno de Windows con soporte de seguridad. El sistema [2] es más antiguo y compatible con casi todo. El formateo [3] elimina la tabla de acceso sin borrar físicamente los datos. El formateo [4] verifica sector a sector todo el disco. Antes de formatear hay que [5] el disco.",
            options: {
                "1": ["FAT32", "NTFS", "exFAT"],
                "2": ["NTFS", "FAT32", "ext4"],
                "3": ["completo", "rápido", "profundo"],
                "4": ["rápido", "completo", "ligero"],
                "5": ["instalar", "particionar", "clonar"]
            },
            answers: { "1": "NTFS", "2": "FAT32", "3": "rápido", "4": "completo", "5": "particionar" }
        },
        {
            title: "Ronda 3: Copias de seguridad",
            text: "Una copia [1] guarda todos los datos del sistema. La copia [2] guarda solo los cambios desde la última copia completa o incremental anterior. La copia [3] acumula todos los cambios desde la última copia completa. Hoy en día es habitual guardar copias en la [4]. La frecuencia de copias depende de las [5] del sistema.",
            options: {
                "1": ["incremental", "diferencial", "completa"],
                "2": ["completa", "incremental", "diferencial"],
                "3": ["incremental", "diferencial", "total"],
                "4": ["impresora", "red local", "nube"],
                "5": ["necesidades", "particiones", "imágenes"]
            },
            answers: { "1": "completa", "2": "incremental", "3": "diferencial", "4": "nube", "5": "necesidades" }
        },
        {
            title: "Ronda 4: Sistemas RAID",
            text: "RAID significa Conjunto Redundante de Discos [1]. El RAID [2] divide los datos entre discos pero no tiene tolerancia a fallos. El RAID [3] crea un espejo exacto de los datos. El RAID 5 necesita al menos [4] discos y usa [5] para recuperar datos ante un fallo.",
            options: {
                "1": ["Dependientes", "Independientes", "Interconectados"],
                "2": ["1", "5", "0"],
                "3": ["0", "5", "1"],
                "4": ["dos", "cuatro", "tres"],
                "5": ["espejos", "paridad", "cifrado"]
            },
            answers: { "1": "Independientes", "2": "0", "3": "1", "4": "tres", "5": "paridad" }
        }
    ];

    let currentFillRound = 0;
    const fillContainer = document.getElementById('fill-container');
    const btnCheckFill = document.getElementById('btn-check-fill');
    const fillResult = document.getElementById('fill-result');

    function initFillRound() {
        if (!fillContainer) return;
        const roundData = allFillRounds[currentFillRound];
        fillResult.textContent = '';
        fillResult.className = 'result-msg';

        // Update button
        btnCheckFill.textContent = `✅ Verificar (Ronda ${currentFillRound + 1}/${allFillRounds.length})`;

        let htmlContent = `<p style="font-weight:600;color:#475569;margin-bottom:1rem;">📖 ${roundData.title}</p>` + roundData.text;
        Object.keys(roundData.options).forEach(key => {
            let selectHtml = `<select id="fill-${key}" class="fill-select"><option value="">---</option>`;
            const opts = [...roundData.options[key]].sort(() => Math.random() - 0.5);
            opts.forEach(opt => {
                selectHtml += `<option value="${opt}">${opt}</option>`;
            });
            selectHtml += `</select>`;
            htmlContent = htmlContent.replace(`[${key}]`, selectHtml);
        });
        fillContainer.innerHTML = htmlContent;
    }

    if (btnCheckFill) {
        btnCheckFill.addEventListener('click', () => {
            const roundData = allFillRounds[currentFillRound];
            let correctCount = 0;
            const total = Object.keys(roundData.answers).length;

            Object.keys(roundData.answers).forEach(key => {
                const select = document.getElementById(`fill-${key}`);
                select.classList.remove('correct', 'incorrect');
                if (select.value === roundData.answers[key]) {
                    select.classList.add('correct');
                    correctCount++;
                } else {
                    select.classList.add('incorrect');
                }
            });

            if (correctCount === total) {
                const isLast = currentFillRound === allFillRounds.length - 1;
                if (isLast) {
                    fillResult.textContent = "🏆 ¡Has completado las 4 rondas! ¡Eres un crack!";
                } else {
                    fillResult.textContent = `✅ ¡Perfecto! Ronda ${currentFillRound + 1} superada. ¡A por la siguiente!`;
                    setTimeout(() => {
                        currentFillRound++;
                        initFillRound();
                    }, 2000);
                }
                fillResult.className = "result-msg success-msg";
            } else {
                fillResult.textContent = `Has acertado ${correctCount} de ${total}. Revisa los fallos en rojo.`;
                fillResult.className = "result-msg error-msg";
            }
        });
    }
    initFillRound();


    // ==========================================
    // ACTIVIDAD 4: EL AHORCADO DEL TÉCNICO (16 palabras)
    // ==========================================
    const hangmanWords = [
        // Particionamiento
        { word: "PARTICION", clue: "División lógica de un disco duro físico." },
        { word: "GPT", clue: "Esquema moderno de particiones que supera los límites del MBR." },
        { word: "MBR", clue: "Esquema antiguo de particiones, limitado a 2TB y 4 particiones primarias." },
        // Sistemas de archivos
        { word: "NTFS", clue: "Sistema de archivos moderno de Windows con soporte de seguridad." },
        { word: "FORMATEO", clue: "Proceso que prepara el disco asignándole un sistema de archivos." },
        { word: "CLUSTER", clue: "Unidad mínima de almacenamiento en un sistema de archivos." },
        // Imagen y clonación
        { word: "CLONACION", clue: "Proceso de copiar un disco a otro de forma idéntica." },
        { word: "CLONEZILLA", clue: "Herramienta libre para crear y restaurar imágenes de disco." },
        { word: "RESTAURACION", clue: "Proceso de recuperar un sistema desde una imagen guardada." },
        // Copias de seguridad
        { word: "INCREMENTAL", clue: "Tipo de copia que solo guarda los cambios desde la última copia anterior." },
        { word: "DIFERENCIAL", clue: "Tipo de copia que acumula todos los cambios desde la última copia completa." },
        { word: "NUBE", clue: "Entorno de almacenamiento remoto en internet (cloud computing)." },
        // RAID
        { word: "PARIDAD", clue: "Información extra que usa el RAID 5 para recuperar datos si un disco falla." },
        { word: "ESPEJO", clue: "Nombre en español del tipo de redundancia que usa el RAID 1." },
        { word: "STRIPING", clue: "Técnica del RAID 0 que divide los datos entre múltiples discos." },
        { word: "REDUNDANCIA", clue: "Duplicación de datos para garantizar su disponibilidad ante fallos." }
    ];

    let currentWordIndex = 0;
    let currentWord = "";
    let guessedLetters = [];
    let lives = 6;

    const elLives = document.getElementById('hangman-lives');
    const elDrawing = document.getElementById('hangman-drawing');
    const elClue = document.getElementById('hangman-clue');
    const elWord = document.getElementById('hangman-word');
    const elKeyboard = document.getElementById('hangman-keyboard');
    const btnNextHangman = document.getElementById('btn-next-hangman');

    function initHangman() {
        if (!elWord) return;

        const hw = hangmanWords[currentWordIndex];
        currentWord = hw.word;
        elClue.style.color = "#1e293b";
        // Show progress + clue
        elClue.innerHTML = `<span style="display:block;font-size:0.85rem;color:#64748b;margin-bottom:4px;">Palabra ${currentWordIndex + 1} de ${hangmanWords.length}</span>${hw.clue}`;
        guessedLetters = [];
        lives = 6;
        btnNextHangman.style.display = 'none';
        btnNextHangman.disabled = false;

        updateHangmanDisplay();
        renderKeyboard();

    }

    function updateHangmanDisplay() {
        elLives.textContent = lives;

        // Draw circles for lives
        let drawing = "";
        for (let i = 0; i < 6; i++) {
            drawing += (i < lives) ? "🟢" : "🔴";
        }
        elDrawing.textContent = drawing;

        // Draw word spaces
        elWord.innerHTML = '';
        let isComplete = true;

        for (let char of currentWord) {
            const box = document.createElement('div');
            box.className = 'letter-box';
            if (guessedLetters.includes(char)) {
                box.textContent = char;
            } else {
                box.textContent = '';
                isComplete = false;
            }
            elWord.appendChild(box);
        }

        const total = hangmanWords.length;
        if (isComplete) {
            const isLast = currentWordIndex >= total - 1;
            elClue.textContent = isLast
                ? `🏆 ¡Felicidades! Has completado las ${total} palabras.`
                : `✅ ¡Correcto! Palabra ${currentWordIndex + 1}/${total}. Pulsa para continuar.`;
            elClue.style.color = "#16a34a";
            disableKeyboard();
            btnNextHangman.style.display = 'block';
            btnNextHangman.textContent = isLast ? "🔄 Volver a empezar" : "Siguiente Palabra →";
            btnNextHangman.disabled = false;
        } else if (lives <= 0) {
            elClue.textContent = `❌ ¡Fin del juego! La palabra era: ${currentWord}`;
            elClue.style.color = "#dc2626";
            disableKeyboard();
            btnNextHangman.style.display = 'block';
            btnNextHangman.textContent = "🔄 Reintentar esta palabra";
            btnNextHangman.disabled = false;
        }
    }

    function renderKeyboard() {
        elKeyboard.innerHTML = '';
        const keyboardLayout = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split('');
        
        keyboardLayout.forEach(letter => {
            const btn = document.createElement('button');
            btn.className = 'key-btn';
            btn.textContent = letter;
            btn.addEventListener('click', () => handleGuess(letter, btn));
            elKeyboard.appendChild(btn);
        });
    }

    function handleGuess(letter, btnNode) {
        if (guessedLetters.includes(letter) || lives <= 0) return;
        
        guessedLetters.push(letter);
        btnNode.disabled = true;

        if (currentWord.includes(letter)) {
            btnNode.classList.add('correct-key');
        } else {
            btnNode.classList.add('wrong-key');
            lives--;
        }
        
        updateHangmanDisplay();
    }

    function disableKeyboard() {
        document.querySelectorAll('.key-btn').forEach(btn => btn.disabled = true);
    }

    if (btnNextHangman) {
        btnNextHangman.addEventListener('click', () => {
            elClue.style.color = "#1e293b";
            if (lives <= 0) {
                // Retry same word
                initHangman();
            } else if (currentWordIndex >= hangmanWords.length - 1) {
                // All words completed — restart from beginning
                currentWordIndex = 0;
                btnNextHangman.textContent = "Siguiente Palabra →";
                initHangman();
            } else {
                // Advance to next word
                currentWordIndex++;
                initHangman();
            }
        });
    }

    initHangman();


    // ==========================================
    // ACTIVIDAD 5: ORDENA LOS PASOS (3 Rondas)
    // ==========================================
    const allSortRounds = [
        {
            title: "Instalación de un controlador (Driver)",
            steps: [
                "Descargar el controlador oficial desde la web del fabricante.",
                "Desconectar el dispositivo si el fabricante lo indica.",
                "Ejecutar el instalador (.exe o .msi).",
                "Conectar el dispositivo cuando el instalador lo solicite.",
                "Reiniciar el equipo para aplicar los cambios."
            ]
        },
        {
            title: "Crear un RAID 5 por Software en Windows",
            steps: [
                "Conectar al menos tres discos físicos adicionales.",
                "Abrir el Administrador de Discos de Windows.",
                "Inicializar los discos como dinámicos.",
                "Seleccionar 'Nuevo volumen RAID-5' en un espacio libre.",
                "Asignar letra de unidad y formatear el volumen."
            ]
        },
        {
            title: "Restaurar Imagen con Clonezilla",
            steps: [
                "Arrancar el equipo desde el USB/CD de Clonezilla.",
                "Seleccionar el idioma y la distribución del teclado.",
                "Elegir modo 'device-image' y montar el repositorio.",
                "Seleccionar la opción 'restoredisk' (restaurar disco).",
                "Confirmar la operación y reiniciar al finalizar."
            ]
        }
    ];

    let currentSortRound = 0;
    let userOrder = [];
    let sortAttempts = 0;

    const sortContainer = document.getElementById('sort-container');
    const sortTaskDesc = document.getElementById('sort-task-desc');
    const btnCheckSort = document.getElementById('btn-check-sort');
    const btnNextSort = document.getElementById('btn-next-sort');
    const sortResult = document.getElementById('sort-result');

    function initSortRound() {
        if (!sortContainer) return;
        const roundData = allSortRounds[currentSortRound];
        sortTaskDesc.textContent = `Proceso: ${roundData.title}`;
        sortResult.textContent = '';
        sortResult.className = 'result-msg';
        btnNextSort.style.display = 'none';
        btnCheckSort.style.display = 'inline-block';
        sortAttempts = 0;

        // Shuffle items
        userOrder = [...roundData.steps].sort(() => Math.random() - 0.5);
        renderSortItems();
    }

    function renderSortItems() {
        sortContainer.innerHTML = '';
        userOrder.forEach((step, index) => {
            const item = document.createElement('div');
            item.className = 'sort-item';
            
            item.innerHTML = `
                <div class="sort-number">${index + 1}</div>
                <div class="sort-content">${step}</div>
                <div class="sort-handle">
                    <button class="sort-btn move-up" title="Subir" ${index === 0 ? 'disabled' : ''}>▲</button>
                    <button class="sort-btn move-down" title="Bajar" ${index === userOrder.length - 1 ? 'disabled' : ''}>▼</button>
                </div>
            `;

            item.querySelector('.move-up').onclick = () => moveStep(index, -1);
            item.querySelector('.move-down').onclick = () => moveStep(index, 1);
            
            sortContainer.appendChild(item);
        });
    }

    function moveStep(index, direction) {
        const target = index + direction;
        if (target < 0 || target >= userOrder.length) return;
        
        // Swap
        const temp = userOrder[index];
        userOrder[index] = userOrder[target];
        userOrder[target] = temp;
        
        renderSortItems();
    }

    if (btnCheckSort) {
        btnCheckSort.addEventListener('click', () => {
            const roundData = allSortRounds[currentSortRound];
            let isCorrect = true;

            userOrder.forEach((step, index) => {
                if (step !== roundData.steps[index]) {
                    isCorrect = false;
                }
            });

            if (isCorrect) {
                sortResult.textContent = "✅ ¡Orden correcto! Proceso completado con éxito.";
                sortResult.className = "result-msg success-msg";
                btnCheckSort.style.display = 'none';
                btnNextSort.style.display = 'inline-block';
            } else {
                sortAttempts++;
                if (sortAttempts >= 3) {
                    sortResult.textContent = "💡 Has agotado los 3 intentos. Aquí tienes la solución correcta para que puedas aprender el proceso.";
                    sortResult.className = "result-msg error-msg";
                    
                    // Show correct solution
                    userOrder = [...roundData.steps];
                    renderSortItems();
                    
                    // Disable handles
                    sortContainer.querySelectorAll('.sort-btn').forEach(btn => btn.disabled = true);
                    
                    btnCheckSort.style.display = 'none';
                    btnNextSort.style.display = 'inline-block';
                } else {
                    sortResult.textContent = `❌ El orden no es correcto aún. Te quedan ${3 - sortAttempts} intentos.`;
                    sortResult.className = "result-msg error-msg";
                }
            }
        });
    }

    if (btnNextSort) {
        btnNextSort.addEventListener('click', () => {
            currentSortRound = (currentSortRound + 1) % allSortRounds.length;
            initSortRound();
        });
    }

    initSortRound();


    // ==========================================
    // ACTIVIDAD 6: VERDADERO O FALSO (2 Rondas)
    // ==========================================
    const allTFRounds = [
        [
            { s: "GPT permite crear más de 4 particiones primarias en un mismo disco duro.", a: true, e: "Cierto. GPT no tiene el límite de 4 particiones primarias del antiguo MBR." },
            { s: "El sistema de archivos NTFS es compatible nativamente para escritura en macOS.", a: false, e: "Falso. macOS puede leer NTFS pero requiere software extra para escribir en él." },
            { s: "Un RAID 0 es el nivel que ofrece mayor seguridad ante el fallo de un disco.", a: false, e: "Falso. RAID 0 no tiene redundancia; si falla un disco, se pierden todos los datos." },
            { s: "La partición de recuperación suele estar oculta para evitar borrados accidentales.", a: true, e: "Cierto. Se oculta para proteger las herramientas de restauración del fabricante." },
            { s: "El formateo rápido comprueba físicamente cada sector dañado del disco.", a: false, e: "Falso. Solo el formateo completo verifica la superficie física del disco." },
            { s: "Clonezilla es una herramienta gratuita y de código abierto (Open Source).", a: true, e: "Cierto. Es una de las herramientas libres más potentes para clonación." },
            { s: "Se recomienda instalar siempre drivers desde la página oficial del fabricante.", a: true, e: "Cierto. Garantiza la compatibilidad y seguridad del controlador." },
            { s: "Una copia incremental es más lenta de realizar que una copia completa.", a: false, e: "Falso. La incremental es más rápida porque solo copia los cambios recientes." }
        ],
        [
            { s: "El RAID 5 necesita al menos 3 discos duros físicos para funcionar.", a: true, e: "Cierto. Usa 2 discos para datos y 1 para la paridad distribuida (mínimo)." },
            { s: "La paridad en un RAID sirve para recuperar los datos si falla un disco.", a: true, e: "Cierto. Es información matemática que permite reconstruir lo perdido." },
            { s: "Mover un archivo a otra carpeta del mismo disco tarda mucho tiempo en NTFS.", a: false, e: "Falso. Solo se cambia la ruta en la tabla de archivos, no se mueven los datos físicos." },
            { s: "Un SSD se debe desfragmentar cada semana para que no pierda velocidad.", a: false, e: "Falso. Los SSD no deben desfragmentarse nunca, reduce su vida útil sin mejora." },
            { s: "La copia diferencial acumula cambios desde la última copia completa.", a: true, e: "Cierto. Por eso cada vez ocupa más espacio hasta la siguiente copia completa." },
            { s: "MBR es obligatorio si queremos usar el modo de arranque seguro (Secure Boot).", a: false, e: "Falso. Secure Boot requiere obligatoriamente GPT y UEFI." },
            { s: "Las particiones extendidas solo existen en el esquema de particiones MBR.", a: true, e: "Cierto. En GPT todas las particiones son iguales y no hace falta este truco." },
            { s: "PXE permite arrancar un ordenador a través de la red (tarjeta Ethernet).", a: true, e: "Cierto. Se usa para instalaciones masivas desde un servidor central." }
        ]
    ];

    let currentTFRound = 0;
    let currentTFIndex = 0;
    let tfLives = 3;

    const elTFStatement = document.getElementById('tf-statement');
    const elTFLives = document.getElementById('tf-lives');
    const elTFProgress = document.getElementById('tf-progress');
    const elTFExplanation = document.getElementById('tf-explanation');
    const btnTFTrue = document.getElementById('btn-tf-true');
    const btnTFFalse = document.getElementById('btn-tf-false');
    const btnTFNext = document.getElementById('btn-tf-next');

    function initTFGame() {
        if (!elTFStatement) return;
        currentTFIndex = 0;
        tfLives = 3;
        updateTFStats();
        showTFQuestion();
    }

    function updateTFStats() {
        elTFLives.textContent = "❤".repeat(tfLives) + "🖤".repeat(3 - tfLives);
        elTFProgress.textContent = `${currentTFIndex + 1} / ${allTFRounds[currentTFRound].length}`;
    }

    function showTFQuestion() {
        const q = allTFRounds[currentTFRound][currentTFIndex];
        elTFStatement.textContent = q.s;
        elTFExplanation.style.display = 'none';
        btnTFNext.style.display = 'none';
        btnTFTrue.disabled = false;
        btnTFFalse.disabled = false;
        document.querySelector('.tf-card').classList.remove('tf-correct', 'tf-incorrect');
    }

    function handleTFGuess(guess) {
        const q = allTFRounds[currentTFRound][currentTFIndex];
        const isCorrect = guess === q.a;

        btnTFTrue.disabled = true;
        btnTFFalse.disabled = true;
        elTFExplanation.style.display = 'block';
        elTFExplanation.innerHTML = `<strong>${isCorrect ? '✅ ¡Correcto!' : '❌ ¡Incorrecto!'}</strong><br>${q.e}`;
        elTFExplanation.className = `tf-explanation ${isCorrect ? 'tf-correct' : 'tf-incorrect'}`;
        document.querySelector('.tf-card').classList.add(isCorrect ? 'tf-correct' : 'tf-incorrect');

        if (!isCorrect) {
            tfLives--;
            updateTFStats();
        }

        if (tfLives <= 0) {
            elTFExplanation.innerHTML += `<br><br><strong style="color:#ef4444;">💀 HAS PERDIDO LAS VIDAS. Reiniciando ronda...</strong>`;
            btnTFNext.textContent = "Reiniciar Ronda";
            btnTFNext.style.display = 'inline-block';
        } else if (currentTFIndex === allTFRounds[currentTFRound].length - 1) {
            const isLastRound = currentTFRound === allTFRounds.length - 1;
            elTFExplanation.innerHTML += `<br><br><strong style="color:#22c55e;">🏆 ¡RONDA COMPLETADA!</strong>`;
            btnTFNext.textContent = isLastRound ? "Volver a empezar" : "Siguiente Ronda →";
            btnTFNext.style.display = 'inline-block';
        } else {
            btnTFNext.textContent = "Continuar →";
            btnTFNext.style.display = 'inline-block';
        }
    }

    if (btnTFTrue) btnTFTrue.onclick = () => handleTFGuess(true);
    if (btnTFFalse) btnTFFalse.onclick = () => handleTFGuess(false);

    if (btnTFNext) {
        btnTFNext.onclick = () => {
            if (tfLives <= 0) {
                initTFGame();
            } else if (currentTFIndex === allTFRounds[currentTFRound].length - 1) {
                currentTFRound = (currentTFRound + 1) % allTFRounds.length;
                initTFGame();
            } else {
                currentTFIndex++;
                updateTFStats();
                showTFQuestion();
            }
        };
    }

    initTFGame();

});
