# Disclaimer
- Everything here is my personal notes while writing the code. Use it to know more about how a dev thinks.
- Tudo nesta pasta eu utilizei para organizar meu pensamento. Sinta-se livre parar ver como um dev pensa.



# Criar
/start


# Responder
/answer/index(1-4)
- muda o state se decidir algo stop/errar
- Muda o questionState = answerded
## Flow
- Ver se certa
    - Retornar fim e encerrar tudo
        - Atualizar historico
    - Msg sucesso    
- Atualizar prizes
- Atulizar states (state, hint state...)

# Get New
/next

## Flow
- Se já estive asnwered, muda
- Atualizar historic



# Hint
- Pedir na url /match/hint
    - poder ser ?half ou ?universitary
    - para pular é /match/skip
- Muda o status daquela match
- Se já tiver pedido, devolver a dica correspondente
