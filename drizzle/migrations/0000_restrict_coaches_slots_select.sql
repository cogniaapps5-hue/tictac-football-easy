DROP POLICY IF EXISTS coaches_select ON public.coaches;
CREATE POLICY coaches_select ON public.coaches FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'super_admin') OR public.has_role(auth.uid(),'parent'));
DROP POLICY IF EXISTS training_slots_select ON public.training_slots;
CREATE POLICY training_slots_select ON public.training_slots FOR SELECT TO authenticated
USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'super_admin') OR public.has_role(auth.uid(),'parent'));