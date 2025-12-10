// Funcionalidades para la página de imágenes responsive
document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================
    // 1. MONITOREO DE RESOLUCIÓN EN TIEMPO REAL
    // =========================================
    function updateResolutionInfo() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const dpi = window.devicePixelRatio || 1;
        
        // Actualizar indicadores
        document.getElementById('currentResolution').textContent = `${width} × ${height}`;
        document.getElementById('currentWidth').textContent = `${width}px`;
        document.getElementById('currentHeight').textContent = `${height}px`;
        document.getElementById('dpiRatio').textContent = `${dpi}x`;
        
        // Determinar tamaño cargado para srcset
        updateSrcsetInfo();
        
        // Actualizar breakpoints activos
        updateActiveBreakpoints(width);
    }
    
    // Actualizar información de srcset
    function updateSrcsetInfo() {
        const img = document.getElementById('srcsetDemo');
        const sizeSpan = document.getElementById('loadedSize');
        const ruleSpan = document.getElementById('activeRule');
        
        if (img && img.complete) {
            const naturalWidth = img.naturalWidth;
            const currentWidth = img.width;
            
            // Mostrar tamaño cargado
            sizeSpan.textContent = `${naturalWidth} × ${img.naturalHeight}`;
            
            // Determinar regla activa
            const screenWidth = window.innerWidth;
            let activeRule = '';
            
            if (screenWidth < 600) {
                activeRule = '100vw (Mobile)';
            } else if (screenWidth < 900) {
                activeRule = '80vw (Tablet)';
            } else if (screenWidth < 1200) {
                activeRule = '60vw (Small Desktop)';
            } else {
                activeRule = '50vw (Large Desktop)';
            }
            
            ruleSpan.textContent = activeRule;
        }
    }
    
    // Actualizar breakpoints activos
    function updateActiveBreakpoints(width) {
        const breakpoints = document.querySelectorAll('.direction-item, .breakpoint-item');
        
        // Background images
        const hero = document.querySelector('.hero-background');
        if (hero) {
            if (width < 600) {
                hero.style.backgroundImage = "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop')";
            } else if (width < 1024) {
                hero.style.backgroundImage = "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop')";
            } else {
                hero.style.backgroundImage = "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop')";
            }
        }
    }
    
    // =========================================
    // 2. TABS DE DISPOSITIVOS INTERACTIVOS
    // =========================================
    const deviceTabs = document.querySelectorAll('.device-tab');
    const directionItems = document.querySelectorAll('.direction-item');
    
    deviceTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Quitar clase active de todos
            deviceTabs.forEach(t => t.classList.remove('active'));
            directionItems.forEach(i => i.classList.remove('active'));
            
            // Agregar clase active al tab clickeado
            this.classList.add('active');
            
            // Mostrar info correspondiente
            const device = this.dataset.device;
            const activeItem = document.querySelector(`.direction-item[data-device="${device}"]`);
            if (activeItem) {
                activeItem.classList.add('active');
            }
            
            // Cambiar visualmente (simulación)
            simulateDeviceView(device);
        });
    });
    
    function simulateDeviceView(device) {
        const demoImg = document.querySelector('#pictureDemo');
        if (!demoImg) return;
        
        // Agregar clase de dispositivo para efectos visuales
        const demoArea = document.querySelector('.picture-demo');
        demoArea.classList.remove('mobile-view', 'tablet-view', 'desktop-view');
        demoArea.classList.add(`${device}-view`);
        
        console.log(`Vista simulada: ${device}`);
    }
    
    // =========================================
    // 3. SIMULADOR DE DISPOSITIVOS
    // =========================================
    const deviceSimButtons = document.querySelectorAll('.device-sim');
    
    deviceSimButtons.forEach(button => {
        button.addEventListener('click', function() {
            const width = parseInt(this.dataset.width);
            
            // Simular cambio de tamaño (solo visual)
            const container = document.querySelector('.container');
            if (container) {
                container.style.maxWidth = `${width}px`;
                container.style.transition = 'max-width 0.3s ease';
                
                // Restaurar después de 3 segundos
                setTimeout(() => {
                    container.style.maxWidth = '';
                }, 3000);
            }
            
            // Mostrar notificación
            showNotification(`Simulando dispositivo: ${width}px`);
        });
    });
    
    // =========================================
    // 4. BOTONES DE CONTROL
    // =========================================
    // Tema oscuro/claro
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const isDark = document.body.classList.contains('dark-theme');
            
            if (isDark) {
                document.body.classList.remove('dark-theme');
                this.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.body.classList.add('dark-theme');
                this.innerHTML = '<i class="fas fa-sun"></i>';
            }
            
            // Guardar preferencia
            localStorage.setItem('theme', isDark ? 'light' : 'dark');
        });
        
        // Cargar tema guardado
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    // Modo grid
    const gridToggle = document.getElementById('gridToggle');
    if (gridToggle) {
        gridToggle.addEventListener('click', function() {
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.classList.toggle('grid-view');
                this.classList.toggle('active');
                
                if (mainContent.classList.contains('grid-view')) {
                    showNotification('Vista de cuadrícula activada');
                }
            }
        });
    }
    
    // Mostrar info técnica
    const infoToggle = document.getElementById('infoToggle');
    if (infoToggle) {
        infoToggle.addEventListener('click', function() {
            const infoBoxes = document.querySelectorAll('.info-box, .demo-info');
            infoBoxes.forEach(box => {
                box.classList.toggle('expanded');
            });
            
            this.classList.toggle('active');
        });
    }
    
    // =========================================
    // 5. NOTIFICACIONES Y FEEDBACK
    // =========================================
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
            <button class="close-notification">&times;</button>
        `;
        
        // Estilos
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--upds-blue);
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Botón cerrar
        const closeBtn = notification.querySelector('.close-notification');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto-remover después de 3 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, 3000);
    }
    
    // =========================================
    // 6. INICIALIZACIÓN Y EVENTOS
    // =========================================
    // Actualizar información inicial
    updateResolutionInfo();
    updateSrcsetInfo();
    
    // Actualizar en tiempo real
    window.addEventListener('resize', updateResolutionInfo);
    window.addEventListener('load', updateSrcsetInfo);
    
    // Observar cambios en imágenes
    const demoImg = document.getElementById('srcsetDemo');
    if (demoImg) {
        demoImg.addEventListener('load', updateSrcsetInfo);
    }
    
    // Mostrar bienvenida
    if (!sessionStorage.getItem('updsDemoShown')) {
        setTimeout(() => {
            showNotification('¡Bienvenido al laboratorio de imágenes responsive!');
            sessionStorage.setItem('updsDemoShown', 'true');
        }, 1000);
    }
    
    // =========================================
    // 7. ESTILOS DINÁMICOS PARA NOTIFICACIONES
    // =========================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .close-notification {
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: 10px;
        }
        
        .dark-theme {
            --upds-gray: #1a1a1a;
            --upds-white: #2d3436;
            --upds-text: #f8f9fa;
        }
        
        .grid-view .tech-section {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: var(--space-md);
        }
        
        .expanded {
            max-height: none !important;
            overflow: visible !important;
        }
    `;
    document.head.appendChild(style);
});