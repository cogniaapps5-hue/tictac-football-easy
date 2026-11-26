DROP POLICY IF EXISTS payments_insert ON public.payments;
CREATE POLICY payments_insert ON public.payments FOR INSERT TO authenticated
WITH CHECK (
  public.has_role(auth.uid(),'admin')
  OR (
    status = 'pending' AND rejection_reason IS NULL
    AND EXISTS (SELECT 1 FROM public.players p WHERE p.id = payments.player_id AND p.parent_id = auth.uid())
  )
);