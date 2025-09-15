document.addEventListener('DOMContentLoaded', function() {
    const arquivoInput = document.getElementById('arquivo');
    const preVisualizacao = document.getElementById('pre-visualizacao');
    const galeria = document.querySelector('.galeria');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const btnVoltar = document.getElementById("voltar");

    arquivoInput.addEventListener('change', () => {
      preVisualizacao.innerHTML = ''; // limpa antes de mostrar novas
      const arquivos = arquivoInput.files;

      for (const arquivo of arquivos) {
        const reader = new FileReader();

        reader.onload = (e) => {
          const previewCard = document.createElement('div');
          previewCard.classList.add('preview-card');

          const img = document.createElement('img');
          img.src = e.target.result;

          const legendaInput = document.createElement('textarea');
          legendaInput.placeholder = "Legenda 💬";

          const localInput = document.createElement('input');
          localInput.placeholder = "Localização 📍";

          const postarBtn = document.createElement('button');
          postarBtn.textContent = "Postar";

          postarBtn.addEventListener('click', () => {
            const container = document.createElement('div');
            container.classList.add('foto-container');

            const imagemFinal = document.createElement('img');
            imagemFinal.src = img.src;

            imagemFinal.addEventListener('click', () => {
              modal.style.display = 'flex';
              modalImg.src = imagemFinal.src;
            });

            const legenda = document.createElement('p');
            legenda.textContent = legendaInput.value;

            const local = document.createElement('p');
            local.textContent = localInput.value;
            local.style.fontStyle = 'italic';

            // Botões de editar e deletar
            const btnsContainer = document.createElement('div');
            btnsContainer.classList.add('btns-container');

            const btnEditar = document.createElement('button');
            btnEditar.classList.add('edit-btn');
            btnEditar.title = 'Editar';
            btnEditar.textContent = '✏️';  // <--- emoji como ícone

            const btnDeletar = document.createElement('button');
            btnDeletar.classList.add('delete-btn');
            btnDeletar.title = 'Deletar';
            btnDeletar.textContent = '🗑️';  // <--- emoji como ícone
;

            btnsContainer.appendChild(btnEditar);
            btnsContainer.appendChild(btnDeletar);

            btnEditar.addEventListener('click', (e) => {
              e.stopPropagation(); // impede o clique na imagem também disparar
              const legendaP = container.querySelector('p:nth-of-type(1)');
              const localP = container.querySelector('p:nth-of-type(2)');

              const novaLegenda = prompt('Edite a legenda:', legendaP ? legendaP.textContent : '');
              const novoLocal = prompt('Edite a localização:', localP ? localP.textContent : '');

              if (novaLegenda !== null) {
                if (legendaP) {
                  legendaP.textContent = novaLegenda;
                } else if(novaLegenda.trim() !== '') {
                  const newLeg = document.createElement('p');
                  newLeg.textContent = novaLegenda;
                  newLeg.style.color = '#b30059';
                  newLeg.style.textAlign = 'center';
                  newLeg.style.fontSize = '14px';
                  container.insertBefore(newLeg, localP || null);
                }
              }

              if (novoLocal !== null) {
                if (localP) {
                  localP.textContent = novoLocal;
                } else if(novoLocal.trim() !== '') {
                  const newLocal = document.createElement('p');
                  newLocal.textContent = novoLocal;
                  newLocal.style.color = '#b30059';
                  newLocal.style.textAlign = 'center';
                  newLocal.style.fontSize = '14px';
                  newLocal.style.fontStyle = 'italic';
                  container.appendChild(newLocal);
                }
              }
            });

            btnDeletar.addEventListener('click', (e) => {
              e.stopPropagation(); // impede o clique na imagem também disparar
              container.remove();
            });

            container.appendChild(imagemFinal);
            container.appendChild(btnsContainer);
            if (legendaInput.value.trim()) container.appendChild(legenda);
            if (localInput.value.trim()) container.appendChild(local);

            galeria.appendChild(container);
            previewCard.remove(); // remove prévia após postar
          });

          previewCard.appendChild(img);
          previewCard.appendChild(legendaInput);
          previewCard.appendChild(localInput);
          previewCard.appendChild(postarBtn);
          preVisualizacao.appendChild(previewCard);
        };

        reader.readAsDataURL(arquivo);
      }
    });

    modal.addEventListener('click', () => {
      modal.style.display = 'none';
      modalImg.src = '';
    });

    btnVoltar.addEventListener("click", () => {
      window.location.href = "index.html";
    });
});